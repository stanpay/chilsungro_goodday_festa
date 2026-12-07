#!/usr/bin/env node
// 포트폴리오(/about) 이미지 변환 스크립트.
//
//   design-src/portfolio/<slug>/<class>/<name>.(png|jpg|webp|svg)
//     → public/portfolio/<slug>/<class>-<name>-<폭>.webp   (svg는 그대로 복사)
//     → src/lib/portfolioImages.gen.ts                     (키 → 경로·크기 매니페스트)
//
// 실행: npm run images:portfolio
// 필요 도구: cwebp(`brew install webp`), sips(macOS 기본).
//
// 매니페스트를 타입으로 내보내는 이유: Vercel의 SPA 폴백이 없는 이미지 경로에도
// index.html을 200으로 돌려주기 때문에, 경로 오타는 빌드로 잡히지 않는다.
// 키를 타입으로 만들어 두면 오타가 typecheck 단계에서 걸린다.

import { execFileSync } from "node:child_process";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname, extname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const SRC_ROOT = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(SRC_ROOT, "..", "..");
const OUT_ROOT = join(REPO_ROOT, "public", "portfolio");
const MANIFEST = join(REPO_ROOT, "src", "lib", "portfolioImages.gen.ts");

// 클래스(폴더 이름)별 출력 폭과 cwebp 옵션. 원본보다 큰 폭은 만들지 않는다.
const CLASSES = {
  // 가로형 데스크톱 화면·합성 이미지
  wide: { widths: [960, 1920], args: ["-q", "82", "-m", "6", "-sharp_yuv"] },
  // 세로형 휴대폰 화면
  tall: { widths: [480, 960], args: ["-q", "82", "-m", "6", "-sharp_yuv"] },
  // 9:16 키오스크 화면
  kiosk: { widths: [540, 1080], args: ["-q", "80", "-m", "6", "-sharp_yuv"] },
  // 로고: 작게 쓰이므로 한 가지 폭만, 무손실
  logo: { widths: [320], args: ["-lossless", "-z", "9"] },
};

const RASTER_EXT = new Set([".png", ".jpg", ".jpeg", ".webp"]);

function imageSize(file) {
  const out = execFileSync("sips", ["-g", "pixelWidth", "-g", "pixelHeight", file], {
    encoding: "utf8",
  });
  const width = Number(/pixelWidth:\s*(\d+)/.exec(out)?.[1]);
  const height = Number(/pixelHeight:\s*(\d+)/.exec(out)?.[1]);
  if (!width || !height) throw new Error(`크기를 읽지 못함: ${file}`);
  return { width, height };
}

function svgSize(file) {
  const text = readFileSync(file, "utf8");
  const viewBox = /viewBox="\s*[\d.-]+[\s,]+[\d.-]+[\s,]+([\d.]+)[\s,]+([\d.]+)\s*"/.exec(text);
  if (!viewBox) throw new Error(`viewBox가 없는 SVG: ${file}`);
  return { width: Math.round(Number(viewBox[1])), height: Math.round(Number(viewBox[2])) };
}

function isFresh(output, source) {
  return existsSync(output) && statSync(output).mtimeMs >= statSync(source).mtimeMs;
}

function listDirs(dir) {
  return readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

const manifest = {};
const produced = new Set();
let converted = 0;

for (const slug of listDirs(SRC_ROOT)) {
  for (const cls of listDirs(join(SRC_ROOT, slug))) {
    const config = CLASSES[cls];
    if (!config) {
      throw new Error(`알 수 없는 클래스 폴더: ${slug}/${cls} (허용: ${Object.keys(CLASSES).join(", ")})`);
    }
    const classDir = join(SRC_ROOT, slug, cls);
    const files = readdirSync(classDir)
      .filter((name) => !name.startsWith("."))
      .sort();

    for (const file of files) {
      const ext = extname(file).toLowerCase();
      const name = file.slice(0, -ext.length);
      const source = join(classDir, file);
      const key = `${slug}/${cls}/${name}`;
      if (manifest[key]) throw new Error(`이름이 겹치는 원본: ${key}`);
      const outDir = join(OUT_ROOT, slug);
      mkdirSync(outDir, { recursive: true });

      if (ext === ".svg") {
        const output = join(outDir, `${cls}-${name}.svg`);
        copyFileSync(source, output);
        produced.add(output);
        const url = `/portfolio/${slug}/${cls}-${name}.svg`;
        manifest[key] = { src: url, srcSet: "", ...svgSize(source) };
        continue;
      }
      if (!RASTER_EXT.has(ext)) {
        throw new Error(`지원하지 않는 형식: ${relative(REPO_ROOT, source)}`);
      }

      const original = imageSize(source);
      // 원본보다 큰 폭은 원본 폭으로 낮추고, 그 결과 같은 폭이 겹치면 하나만 남긴다
      const widths = [...new Set(config.widths.map((w) => Math.min(w, original.width)))].sort(
        (a, b) => a - b,
      );
      const variants = widths.map((width) => {
        const output = join(outDir, `${cls}-${name}-${width}.webp`);
        if (!isFresh(output, source)) {
          execFileSync("cwebp", ["-quiet", ...config.args, "-resize", String(width), "0", source, "-o", output]);
          converted += 1;
        }
        produced.add(output);
        return { url: `/portfolio/${slug}/${cls}-${name}-${width}.webp`, ...imageSize(output) };
      });
      const largest = variants[variants.length - 1];
      manifest[key] = {
        src: largest.url,
        srcSet: variants.length > 1 ? variants.map((v) => `${v.url} ${v.width}w`).join(", ") : "",
        width: largest.width,
        height: largest.height,
      };
    }
  }
}

// 원본이 사라진 출력물 정리
let removed = 0;
if (existsSync(OUT_ROOT)) {
  for (const slug of listDirs(OUT_ROOT)) {
    for (const file of readdirSync(join(OUT_ROOT, slug))) {
      const path = join(OUT_ROOT, slug, file);
      if (!produced.has(path)) {
        rmSync(path, { recursive: true });
        removed += 1;
      }
    }
  }
}

const keys = Object.keys(manifest).sort();
const lines = keys.map((key) => {
  const { src, srcSet, width, height } = manifest[key];
  return `  ${JSON.stringify(key)}: { src: ${JSON.stringify(src)}, srcSet: ${JSON.stringify(srcSet)}, width: ${width}, height: ${height} },`;
});
writeFileSync(
  MANIFEST,
  [
    "// 자동 생성 파일 — 직접 수정하지 않는다.",
    "// 원본은 design-src/portfolio/ 에 두고 `npm run images:portfolio`로 다시 만든다.",
    "",
    "export const PORTFOLIO_IMAGES = {",
    ...lines,
    "} as const;",
    "",
    "export type PortfolioImageKey = keyof typeof PORTFOLIO_IMAGES;",
    "",
  ].join("\n"),
);

console.log(
  `이미지 ${keys.length}개 · 새로 변환 ${converted}개 · 정리 ${removed}개 → ${relative(REPO_ROOT, MANIFEST)}`,
);
