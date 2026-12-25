# 이루다 홍보 숏츠

"새해 새희망 새출발" 숏츠 8편(2026-12-26 ~ 2027-01-09, 이틀에 한 번 자정 0시)과 그 영상을 만드는 코드입니다.

- `videos/` 완성된 영상. 파일 이름의 날짜가 올릴 날입니다.
- `src/episodes.js` 회차별 문구와 장면 순서. 문구를 바꾸려면 이 파일만 고치면 됩니다.
- `src/stage.html` 장면 디자인(배경, 글꼴, 애니메이션)
- `src/music.py` 배경음악 합성(직접 만든 음원)
- `src/assets/` 이루다 사이트 화면 캡처

## 다시 만들기

필요한 것: Node.js, Python 3(numpy), ffmpeg, Playwright(Chromium)

```bash
cd src && npm install
```

```bash
node render.js stills ep04
```

```bash
node render.js video ep04 ep08
```

인자 없이 `node render.js video`를 실행하면 8편을 모두 만듭니다. 미리보기 이미지는 `preview/`에 생깁니다.
