# 검증 기록

검증일: 2026-12-02. 이 기록은 실제 실행한 항목과 아직 실행하지 않은 경로를 구분한다.

## 스킬과 제작 지침

- Codex skill-creator의 `quick_validate.py`: **Skill is valid!**
- 세 가지 독립 사용 시나리오: 피너츠풍 25초 한국어 정보 영상의 기획만 작성, 그래픽 팝 Python 실행 명령, 기존 소라 요리사 설정을 유지하는 혼합 제작 대본.
- 시나리오 검토에서 등록부의 호출 예문을 모델 프롬프트에 그대로 섞을 위험을 발견했다. 예문은 사용자 호출 참고로만 쓰고 실제 주제·시간·음성·범위를 유지하도록 수정했다.
- 코드·AI·혼합 방식과 세 콘텐츠 형식은 제작 지침으로 지원한다. AI 서비스 생성, TTS, 실제 유료 외부 작업은 이 저장소 제작 과정에서 실행하지 않았다.

## 웹 갤러리

실제 Chromium에서 `tests/gallery-check.cjs`를 실행했다.

- 스타일 12개 ID 중복 없음, 가이드 파일 경로 확인.
- 12개 모두 2.25초와 4.1초 화면이 다르고, 2.25초로 돌아오면 픽셀이 일치.
- 검색·카테고리 필터·검색 결과 없음·단일 재생·화면 밖 재생 정지 통과.
- 클립보드 복사 및 클립보드가 없는 환경의 선택 복사 대체 UI 통과.
- 320·390·768·1280px 화면 너비에서 가로 넘침 없음. 페이지 JavaScript 오류 없음.
- 데스크톱·모바일 스크린샷과 12개 전체 미리보기를 시각 검토했다. 갤러리는 6초 동작 연구이며 완성된 30초 에피소드 모음은 아니다.

## Canvas 영상

`assets/starter/`의 “귤 모자”를 별도 설치된 화공 v0.12.0의 렌더 CLI로 실제 출력했다. 정지 화면 6개와 MP4를 생성했고 ffprobe로 **1080×1920, 24fps, 144프레임, 6.000초, 무음**을 확인했다. 외부 이미지·폰트는 사용하지 않았다.

## Python 영상

환경: macOS arm64, 프로젝트 전용 Python 3.9.6, skia-python 144.1, FFmpeg. GPU나 브라우저 없이 CPU에서 작화했다.

- `elastic-chase`, `graphic-pop`, `absurd-sitcom` PNG 및 MP4 실제 생성.
- 세 영상 모두 **360×640, H.264, 12fps, 72프레임, 6.000초, 무음**. 공개 샘플은 `docs/python/`에 있다.
- `tests/test_python_renderer.py`의 **5개 테스트 통과**: 등록부 지원 범위, 독립 시점 재현·움직임·불투명 픽셀, 잘못된 시각 거부, 실패 시 기존 파일 보존·임시 파일 정리, 실제 MP4 인코딩.
- 없는 스타일·없는 FFmpeg·인코더 실패도 명확한 오류를 반환하는지 별도로 확인했다.
- Python 예제는 3종만 구현했다. 다른 9종은 Canvas 미리보기와 스타일별 제작 지침을 제공한다.

## 다시 실행하기

```sh
# 기존 화공 런타임을 사용한다. 경로는 사용자 환경에 맞게 지정한다.
NODE_PATH="$HWAGONG_HOME/node_modules" node tests/gallery-check.cjs

# requirements-python.txt로 준비한 가상환경
.venv/bin/python -m unittest discover -s tests -p 'test_*.py'
node --check gallery.js
node --check gallery/scenes.js
node --check assets/starter/film.js
```

별도 린터·타입 검사기·프런트엔드 빌드 의존성은 없다. 갤러리는 정적 HTML/CSS/JavaScript로 배포된다. 다른 운영체제와 Python 버전의 Skia wheel 설치, 외부 모델의 캐릭터 일관성·음성·비용은 별도 검증 대상이다.
