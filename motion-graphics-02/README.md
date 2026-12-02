# S.LSI · AX Challenge

1920 × 1080 · 25 fps · 8.4초. 중앙의 S.LSI 워드마크를 기준으로 25개 화면이 두 번 교차합니다. 첫 번째 몽타주는 빠르게 지나가고 두 번째는 후반으로 갈수록 각 화면에 오래 머뭅니다. [원본 레퍼런스](https://www.instagram.com/p/DgOBZGSMFSz/)

- <a href="https://kor-steven-oh.github.io/2027-ax/motion-graphics-02/" target="_blank" rel="noopener noreferrer">AX Challenge 플레이어</a>를 열면 소리가 켜진 상태로 시작합니다. 브라우저가 자동 재생을 제한하면 재생 버튼을 누르세요. 방향키로 한 프레임씩 이동하고 M으로 소리를 전환할 수 있습니다.
- [FHD MP4](never-static.mp4)에는 레퍼런스의 오디오 트랙이 들어 있습니다.
- [원본과 가로 버전 비교](reference-review.jpg)에서 각 쌍의 왼쪽은 원본, 오른쪽은 같은 시각의 가로 버전입니다.

워드마크, 설계 화면, AI 미션 카드는 Canvas 2D에서 그립니다. 키패드, 간판, 모니터는 가로 구도에 맞춰 생성한 목업에 그래픽을 합성했습니다. 글꼴과 음원은 assets 폴더에 있습니다.

## 편집과 출력

워드마크는 studio.js, 장면별 그래픽은 plates.js, 컷 순서와 오프닝 타이밍은 reel.js에서 수정합니다. Chrome, FFmpeg, uv가 설치된 환경에서 이 폴더를 기준으로 실행하세요.

```sh
uv run export.py
uv run check_player.py
```
