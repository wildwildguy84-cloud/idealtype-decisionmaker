# idealtype-decisionmaker · 「나의 이상형은?」 에셋 CDN

v9.17.12 단일 HTML에 내장돼 있던 **원본 에셋 121개 / 28,029,002B (26.73MB)** 를
무손실(재압축·리사이즈 없음)로 분리해 둔 공개 저장소입니다. 게임 코드가 바로 참조할 수 있는 베이스 URL:

- GitHub Pages: `https://wildwildguy84-cloud.github.io/idealtype-decisionmaker/`
- jsDelivr: `https://cdn.jsdelivr.net/gh/wildwildguy84-cloud/idealtype-decisionmaker@main/`
- raw: `https://raw.githubusercontent.com/wildwildguy84-cloud/idealtype-decisionmaker/main/`

## 구성

| 그룹 | 파일 수 | 설명 |
| --- | --- | --- |
| BGM | 4 | 배경음악 4트랙 (mp3) |
| ILLUST | 20 | 인물 일러스트 20종 (ILLUST 객체) |
| PROFILE | 20 | 인물 프로필/아바타 20종 (PROFILE 객체) |
| STUDENT_DATA | 20 | 학생 데이터 이미지 20종 (STUDENT_DATA 객체) |
| LAND_ART | 31 | 배경/장소 31종 (LAND_ART 객체) |
| ROOM_ART | 7 | 방·전신 아트 7종 (ROOM_ART 객체) |
| ART_FILES | 17 | 장면 카드·스프라이트/컷 17종 (ART_FILES 객체) |
| opening | 1 | 오프닝 영상 (video 태그) |
| dream-angel | 1 | 오프닝 꿈속 천사 이미지 (#dreamAngel) |

예시 경로:

| 경로 | 바이트 | MIME |
| --- | --- | --- |
| `assets/bgm/ending.mp3` | 720,877 | audio/mpeg |
| `assets/bgm/morning.mp3` | 540,945 | audio/mpeg |
| `assets/bgm/reveal.mp3` | 360,387 | audio/mpeg |
| `assets/bgm/shop.mp3` | 540,945 | audio/mpeg |
| `assets/illust/adam.webp` | 63,820 | image/webp |
| `assets/illust/chloe.webp` | 41,900 | image/webp |

## 사용법

```js
const BASE = "https://wildwildguy84-cloud.github.io/idealtype-decisionmaker/";            // 또는 jsDelivr/raw 베이스
const bgmMorning = BASE + "assets/bgm/morning.mp3";
const illustAdam = BASE + "assets/illust/adam.webp";
```

`manifest.json` 에 파일마다 `group` · `key`(원래 코드의 객체 키) · `path` · `url` · `bytes` · `sha256` ·
`mime` · `width` · `height` 가 들어 있습니다. `codeRefs` 는 v9.17.12 코드가 쓰던
`assets/sprites/avatar/hero_default_sprite.png` 같은 경로 → 실제 파일 URL 대응표입니다
(당시 PNG 이름으로 저장돼 있던 7개 스프라이트는 실제 바이트가 WebP라 `.webp` 로 올렸습니다).
