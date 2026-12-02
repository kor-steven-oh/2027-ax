# Showreel 2026 · FHD 재구성

<a href="https://kor-steven-oh.github.io/2027-ax/motion-graphics/" target="_blank" rel="noopener noreferrer">SEBIN OH 쇼릴 플레이어</a>에서 재생할 수 있습니다. 소리는 기본으로 켜져 있으며, 자동재생이 제한된 브라우저에서는 재생 버튼으로 시작합니다. 타임라인과 장면 선택으로 이동하고, 일시정지·프레임 이동·재생 속도·전체화면을 조절할 수 있습니다. 시간 표시의 점 뒤 두 자리는 프레임 번호입니다. `showreel.mp4`는 같은 Canvas 장면을 프레임별로 출력한 1920×1080, 30fps, 35초 영상입니다.

Ahmed H Anwar의 쇼릴을 기준으로 8개 장면의 순서, 붉은 점과 원본 오디오를 유지했습니다. 이름은 SEBIN OH와 Steven으로 조판했습니다. 서비스 여섯 장과 작품 12장은 제목을 왼쪽, 그래픽을 오른쪽에 배치했습니다. From/To 장면에서는 From과 To를 위아래로 정렬하고 붉은 점이 세로선을 따라 내려갑니다. 6번은 소프트웨어 개발과 HR 경력 각 6년을 보여준 뒤 `COUNTLESS IDEAS.`로 마무리합니다. 오프닝 숫자와 엔딩 서명은 중앙 구도를 유지합니다. [참고 영상](https://www.instagram.com/p/DgaLJ7OIoUV/)

- `reel.js`에서 장면 타이밍, 문구, 글자별 등장 모션, 카메라와 전환을 수정합니다. 음악에 맞춘 확대 강도는 원본의 박자별 움직임과 저음 강약을 바탕으로 정했습니다.
- `panels.js`에는 서비스 소개 여섯 장과 작품 카드 12개의 텍스트 및 도형이 있습니다.
- `drawing.js`에는 글꼴, 색상, 도형 그리기와 붉은 점의 좌표 보간이 있습니다. `dot-motion.js`의 좌표는 참고 영상에서 측정했습니다.
- Poppins 네 굵기를 로컬에 포함했습니다. [글꼴 원본](https://github.com/google/fonts/tree/main/ofl/poppins) · [글꼴 라이선스](fonts/OFL.txt)

수정 후 이 폴더에서 `uv run export.py`를 실행해 MP4를 다시 만듭니다. Google Chrome과 FFmpeg가 필요합니다.
