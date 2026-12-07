# J.A.R.V.I.S. Neural Interface

검은 화면 중앙의 주황색 코어와 영어 음성·텍스트 콘솔을 제공하는 정적 웹 프로젝트입니다.
배포 버전 6의 기준 커밋은 `19223fce48a20be2312db4771df2100b35f7d6aa`입니다.

## 로컬에서 실행

`assets/` 폴더를 `index.html` 옆에 두고 `index.html`을 더블클릭하세요.

로컬 서버로 실행하려면 이 폴더에서 다음 명령을 실행한 뒤 브라우저에서 http://localhost:8000 을 엽니다.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Windows에서 Python 런처를 사용하면 다음 명령으로 실행할 수 있습니다.

```powershell
py -3 -m http.server 8000 --bind 127.0.0.1
```

별도 빌드나 npm 설치 없이 실행됩니다. 파일을 수정한 뒤 브라우저를 새로 고치면 변경 사항을 확인할 수 있습니다.

## 수정할 파일

| 파일 | 역할 |
| --- | --- |
| `index.html` | 반응형 레이아웃, 스타일, 음성 입출력, 명령 처리, 활동 기록, WebGL을 사용할 수 없을 때 표시하는 Canvas 애니메이션 |
| `assets/jarvis-voice.js` | 브라우저에서 실행하는 영어 Piper 음성 합성 |
| `assets/core-interface.js` | 3D 코어의 앰버 팔레트, 상태별 움직임, 음량에 따른 강도, 클릭·드래그 설정 |
| `assets/jarvis-orb.js` | 원본 데모에서 가져온 축소 번들. React와 Three.js 기반 코어가 포함되어 있습니다. |
| `LICENSE.txt` | 원본 코어의 MIT 라이선스 |

## 동작 확인

- **Text console**에서 `17 × 9`를 입력하면 153이 표시됩니다. **Activity log**에서 명령을 확인할 수 있습니다.
- **Start voice chat**을 누르고 마이크를 허용한 뒤 “What time is it?”라고 말해 보세요. 음성 인식과 합성은 브라우저의 지원 여부 및 설정에 따릅니다.
- 영어 음성 인식, 자막, 음성 답변을 사용합니다. 텍스트 콘솔은 기존 한국어 명령도 인식합니다. 첫 음성 응답 때 약 114 MB의 고품질 모델과 실행 라이브러리를 내려받아 브라우저에서 합성합니다. 영화 JARVIS의 음색을 재현한 커뮤니티 모델입니다. [모델과 출처](https://huggingface.co/jgkawell/jarvis)
- 모델을 불러올 수 없으면 브라우저의 영어 TTS를 사용합니다. 오른쪽 위 스피커 버튼으로 음성 출력을 끌 수 있습니다.
- WebGL 코어는 마이크 입력과 모델이 합성한 음성의 실제 음량에 반응합니다.
- 현재 비서는 내장 명령을 처리합니다. 명령을 추가하려면 `index.html`의 `reply()`를 수정하세요.

[코어 원본 프로젝트](https://github.com/cyber1443/jarvis-ai-orb-web-animation)
