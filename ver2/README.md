# Motion Studies · ver2

[세 편 연속 재생](index.html) · 1920 × 1080 · 60 fps · H.264 / AAC

| 작품 | 길이 | 장면 편집 |
| --- | --- | --- |
| [SEBIN OH — Showreel](showreel.mp4) | 35초 · 2,100프레임 | [sebin.js](src/sebin.js) |
| [S.LSI — AX Challenge](never-static.mp4) | 10.8초 · 648프레임 | [challenge.js](src/challenge.js) |
| [AX — Identity in Reverse](ax-identity.mp4) | 약 7.97초 · 478프레임 | [identity.js](src/identity.js) |

두 번째와 세 번째 영상에는 빠른 화면 전환과 명암 변화가 있습니다. 재생 버튼을 누르면 소리와 함께 시작합니다. 좌우 방향키로 한 프레임씩 이동하고, M으로 소리, F로 전체화면을 전환합니다. 시간의 소수점 뒤 두 자리는 프레임 번호입니다.

## 소스와 출력

[렌더링 화면](src/render.html#1/355)의 주소 끝에서 작품 번호와 0부터 시작하는 프레임 번호를 지정합니다. 예를 들어 `#2/456`은 미션 티켓, `#3/12`는 입체 AX입니다. [studio.js](src/studio.js)는 벡터 윤곽과 조판, [metal.js](src/metal.js)는 금속의 두께, 모서리, 반사광과 카메라를 담당합니다. 코드에서 장면 시간을 바꾸면 [player.js](player.js)의 장면 시작 프레임도 맞춰 주세요.

이 폴더에서 Chrome, FFmpeg, uv를 사용합니다. 2·3편을 다시 렌더링하려면 WebGL 2와 GPU 가속이 필요합니다. 플레이어는 폴더 안의 완성된 MP4를 직접 재생합니다.

```sh
uv run export.py        # 세 편과 포스터 출력
uv run export.py 2      # 두 번째 영상만 다시 출력
uv run check_player.py  # 원음 대조, 화면 규격과 재생 동작 점검
```

재출력할 때는 기존 [쇼릴](../motion-graphics/README.md), [티저](../motion-graphics-02/README.md), [아이덴티티](../motion-graphics-03/README.md)의 음원, 글꼴, 로고 윤곽과 목업을 사용합니다. 쇼릴의 Orbit 작업물은 이번 버전을 위해 제작한 디자인 시안입니다.
