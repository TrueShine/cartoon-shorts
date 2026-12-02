# Python 직접 작화와 렌더

Python으로 그림을 그려 영상으로 만들거나 브라우저 없이 렌더할 때 읽는다. 이 저장소의 `scripts/render_python.py`는 **Skia CPU raster → RGBA 프레임 → ffmpeg** 경로를 실제 구현한다. Canvas 페이지를 캡처하지 않으며 AI 생성 서비스를 호출하지 않는다.

## 현재 방법 선택

2026-12-02에 아래 프로젝트 공식 자료와 실행 환경을 확인했다. 설치 검증 버전은 **skia-python 144.1**이다. 문서 페이지의 `0.0.1` 표시는 패키지 버전으로 사용하지 않는다. 다른 OS·Python에서는 먼저 호환 wheel과 시스템 라이브러리를 확인한다.

| 방법 | 적합한 작업 | 이 스킬에서의 선택 |
|---|---|---|
| skia-python | 안티앨리어싱 벡터 경로, 베지어 캐릭터, 변환·클리핑, 직접 래스터 출력 | 기본 Python 경로. CPU Surface로 화면 서버·GPU 컨텍스트 없이 제작 |
| Pillow ImageDraw | 이미지 합성, 자막, 단순 도형, 이미 Pillow 중심인 프로젝트 | 기존 코드가 있다면 재사용. 정교한 곡선 캐릭터의 공통 엔진으로 새로 얹지는 않음 |
| Pillow + aggdraw | Pillow 이미지에 안티앨리어싱 곡선·알파 합성 | Pillow 자산 파이프라인을 유지해야 할 때의 선택지. 현재 샘플에는 추가하지 않음 |

Skia는 경로에 직선·2차/3차 베지어를 담고, Canvas의 변환과 Paint의 색·선·안티앨리어싱을 Surface 픽셀에 적용한다. 이 예제는 `PathBuilder`, `Paint(AntiAlias=True)`, `save/translate/rotate/scale/restore`, RGBA raster Surface를 사용한다. GPU 지원이 있다는 사실과 이 구현의 GPU 사용 여부는 다르며, 이 구현은 CPU만 쓴다. [Path](https://skia-python.github.io/skia-python/reference/skia.Path.html), [Canvas](https://skia-python.github.io/skia-python/reference/skia.Canvas.html), [Surface](https://skia-python.github.io/skia-python/reference/skia.Surface.html)

Pillow 공식 문서는 ImageDraw를 단순 2D 도구로 설명하고 고급 작화에 aggdraw를 연결한다. Skia를 설치할 수 없는 기존 Pillow 환경에서는 2~4배 큰 캔버스에 그리고 LANCZOS로 축소하는 방법을 검토한다. 곡선·변환을 직접 구현해야 하고 메모리와 렌더 비용이 커지므로 자동으로 같은 품질이라고 하지 않는다. **이 저장소의 CLI에는 Pillow fallback을 구현하지 않았다.** [Pillow ImageDraw](https://pillow.readthedocs.io/en/stable/reference/ImageDraw.html), [aggdraw](https://github.com/pytroll/aggdraw)

## 설치와 실행

스킬/저장소 루트에서 프로젝트 전용 가상환경을 사용한다. 시스템 Python 패키지를 변경하지 않는다. ffmpeg가 이미 설치돼 있어야 MP4를 만들 수 있다. PNG에는 ffmpeg가 필요 없다. 의존성은 검증 버전을 고정했다. 업데이트는 호환성과 실제 렌더를 확인한 뒤 한다. [skia-python 설치 안내](https://github.com/skia-python/skia-python)

```sh
python3 -m venv .venv
.venv/bin/python -m pip install --only-binary=:all: -r requirements-python.txt

# 시점 하나의 실제 PNG
.venv/bin/python scripts/render_python.py still --style elastic-chase \
  --at 4.5 --size 360x640 --out out/python/elastic-chase.png

# 6초·72프레임·무음 MP4 미리보기
.venv/bin/python scripts/render_python.py video --style elastic-chase \
  --fps 12 --size 360x640 --out out/python/elastic-chase.mp4

# 세로 Full HD, 24fps
.venv/bin/python scripts/render_python.py video --style graphic-pop \
  --fps 24 --size 1080x1920 --out out/python/graphic-pop.mp4
```

설치·긴 렌더는 환경의 백그라운드 작업 기능을 쓰고 종료 코드까지 확인한다. 기존 출력 교체는 `--overwrite`로 명시한다. 실패한 MP4 임시 파일은 정리되고 기존 파일은 성공 전까지 보존된다. 출력 크기는 짝수의 9:16, 프레임레이트는 1~60fps다. `--ffmpeg /path/to/ffmpeg`로 실행 파일을 지정할 수 있다.

## 구현된 스타일 범위

전체 스타일 갤러리 중 아래 **3개만 Python 작화 예제가 있다.** 다른 스타일 이름을 CLI에 넣으면 오류를 내며 비슷한 샘플로 대체하지 않는다. 전체 12종을 Python으로 구현했다고 표시하지 않는다.

| ID | 고유 캐릭터와 색·형태 | 6초 동작 |
|---|---|---|
| `elastic-chase` | 꿀색 족제비 역무원, 긴 꼬리·주둥이, 청록 조끼, 둥근 구두 | 떠다니는 표를 따라 도약한 뒤 머리에 표가 붙음 |
| `graphic-pop` | 하늘색 사각 얼굴과 자몽색 사다리꼴 몸의 우편 로봇 | 대각선 돌진, 배달 봉투, 착지와 그래픽 반응 |
| `absurd-sitcom` | 민트색 눈자루 소라 요리사, 나선 껍데기, 산호색 주방 | 소금 한 알이 떨어지자 커진 거품을 보고 얼어붙음 |

공통 360×640 도안 좌표를 출력 크기로 변환한다. 스타일마다 실루엣·소품·배경·색·동작을 별도로 그린다. 현재 예제에는 외부 폰트·이미지·음악이 없다. 작품 요청에서는 이 6초 샘플을 결과로 돌려주지 말고 실제 기획에 맞는 장면과 타임라인을 구현한다.

## 결정성과 제작 확장

`render_frame(style, t, width, height)`는 현재 프레임 전체를 그린다. 이전 호출에 의존하는 좌표, 실시간 시계, 프레임별 난수를 쓰지 않는다. 같은 프로세스에서 5초→1초→5초 순으로 불러 두 5초 RGBA 바이트가 같아야 한다. 라이브러리 버전·플랫폼을 바꿨을 때까지 픽셀 동일성을 보장하지 않는다.

배경 → 뒤쪽 부위 → 몸 → 얼굴·앞쪽 부위 → 소품·반응 순으로 그린다. 관절은 로컬 좌표와 `save/restore`로 분리한다. 접촉·도약·반응의 기준 시각을 공유하고 `ease` 구간을 조정한다. 더 긴 작품은 장면의 시작/끝을 한 타임라인에 두고 해당 장면의 로컬 시각으로 렌더한다.

Python 쪽에서 `image.toarray(colorType=RGBA)`로 채널 순서를 명시해 ffmpeg에 넘긴다. 프레임을 모두 메모리에 모으거나 PNG 중간 파일을 수백 장 만들지 않는다. H.264/yuv420p MP4로 출력하며 음성은 별도의 후반 작업이다. 오디오 요청이 있는 작품에서 이 무음 샘플을 완성본이라고 하지 않는다.

## 검증

```sh
ffprobe -v error -count_frames \
  -show_entries stream=codec_name,width,height,r_frame_rate,nb_read_frames:format=duration \
  -of json out/python/elastic-chase.mp4
```

360×640·12fps 예제는 6.000초, 72프레임을 기대한다. 세 스타일의 첫·중간·마지막 프레임을 보고 캐릭터와 소품의 연속성을 확인한다. 알 수 없는 스타일, 없는 ffmpeg, 잘못된 크기는 명확히 실패해야 한다. PNG 생성 성공과 MP4 재생·음성 검증은 별개다. 렌더 환경·Skia 버전·실행 명령을 작품 제작 기록에 남긴다.
