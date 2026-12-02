# 카툰 숏츠 · Cartoon Shorts

**대본에서 완성 영상까지 만드는 카툰 숏츠 제작 스킬.**

[화공](https://github.com/TrueShine/hwagong)의 코드 기반 제작 방식에서 출발해, 캐릭터 카툰에 필요한 연출과 AI 생성 경로를 별도로 구성했습니다. Codex 등의 `SKILL.md` 기반 에이전트에서 사용합니다.

**[스타일 갤러리 열기 →](https://trueshine.github.io/cartoon-shorts/)** · 12개 움직이는 코드 샘플 · 검색과 프롬프트 복사

![12개 카툰 스타일](docs/gallery-contact.jpg)

## 스타일

| 프리셋 | 참고하는 감각 | 주요 표현 |
|---|---|---|
| `elastic-chase` | 톰과 제리 | 탄력 있는 포즈, 추격, 준비 동작과 물리적 개그 |
| `graphic-pop` | 파워퍼프걸 | 굵은 선, 큰 눈, 단순한 도형, 그래픽 액션 |
| `absurd-sitcom` | 스폰지밥 | 과장된 얼굴, 대비되는 성격, 엉뚱한 상황극 |
| `rubber-hose` | 고전 플라이셔 · 베티 붑 | 흑백 잉크, 파이 모양 눈, 고무 팔다리 |
| `atomic-lab` | 덱스터의 실험실 | 각진 발명가, 큰 고글, 기하 실험실 |
| `candy-quest` | 어드벤처 타임 | 점눈, 둥근 언덕, 간결한 모험 |
| `paper-cutout` | 사우스 파크 | 종이 레이어, 단순한 얼굴, 제한 동작 |
| `noir-deco` | 배트맨 애니메이션 시리즈 | 아르데코 도시, 각진 망토, 강한 그림자 |
| `mystery-pines` | 그래비티 폴즈 | 따뜻한 숲, 작은 단서, 미스터리 |
| `pastel-strip` | 피너츠 | 섬세한 펜선, 연한 색, 작은 몸짓 |
| `suburban-satire` | 심슨 가족 | 교외 시트콤, 반복 공간, 무심한 반응 |
| `pink-pantomime` | 핑크 팬더 | 길쭉한 실루엣, 기하 배경, 팬터마임 |

작품명은 스타일 방향을 설명하기 위한 참고입니다. 이 프로젝트는 해당 작품의 공식 제품이 아닙니다. 새 캐릭터를 기본으로 설계하며 사용자 레퍼런스를 반영할 수 있습니다.

## 만들 수 있는 영상

- **공감·반전 스토리:** 직장 생활, 일상, 관계, 시각적 개그.
- **지식·정보 설명:** 한 가지 질문을 캐릭터와 시각 비유로 설명.
- **고정 캐릭터 연재:** 외형·목소리·세계관을 유지하는 에피소드.

세 유형은 모든 스타일 프리셋과 조합할 수 있습니다. Canvas·Python 코드 애니메이션, AI 이미지·영상 생성, 두 방식의 혼합을 지원하는 제작 지침이 포함되어 있습니다.

## 설치

Codex의 개인 스킬 경로에 복제합니다. 기존 폴더가 있다면 덮어쓰지 말고 별도 경로에서 비교하세요.

```sh
git clone https://github.com/TrueShine/cartoon-shorts.git "${CODEX_HOME:-$HOME/.codex}/skills/cartoon-shorts"
```

새 대화에서 `$cartoon-shorts`로 호출합니다. 다른 에이전트에서는 그 환경의 스킬 경로에 이 폴더를 배치합니다.

```text
$cartoon-shorts 톰과 제리 느낌의 탄력 있는 동작으로,
오렌지 고양이가 월요일 알람과 싸우는 30초 세로 코미디를 코드로 만들어 줘.

$cartoon-shorts 파워퍼프걸 같은 단순한 도형과 굵은 선으로,
비누가 기름을 씻어 내는 원리를 설명하는 40초 AI 애니메이션을 만들어 줘.

$cartoon-shorts 스폰지밥 느낌의 과장된 표정과 상황극으로,
편의점에서 일하는 오리지널 바다생물 2명의 연재를 만들자.
캐릭터 설정과 5편의 개요, 첫 편의 30초 완성 영상을 혼합 방식으로 만들어 줘.
```

## 실행 환경과 결과물

스킬 자체는 지침과 원본 Canvas 예제이며, 렌더 엔진이나 유료 생성 서비스를 내장하지 않습니다.

- **Canvas 영상:** 별도 설치된 화공 렌더 도구와 Node·Chromium·FFmpeg를 활용합니다. [실행 명령](references/code-production.md).
- **Python 직접 작화:** Skia-Python의 벡터 곡선·변환·안티앨리어싱으로 프레임을 그려 FFmpeg에 전달합니다. 브라우저 없이 실행하며, 첫 세 스타일의 실제 예제를 포함합니다. [설치·실행·검증](references/python-production.md).
- **AI 영상:** 연결된 이미지·영상·음성 생성 도구가 필요합니다. Newtake 사용 흐름을 포함하고, 다른 도구도 현재 기능과 입력 규격을 확인해 사용할 수 있습니다. [AI 제작 흐름](references/ai-production.md).
- **기획만:** 외부 생성 없이 대본·캐릭터 설정·장면표·프롬프트를 만듭니다.

제작 요청 범위에 맞춰 완성 영상, 포스터, 자막, 소스 또는 생성 설정, 자산 출처와 검증 기록을 전달합니다. 플랫폼 자동 게시나 무제한 생성은 기본 동작이 아닙니다.

## Python으로 바로 렌더하기

Python과 FFmpeg가 있는 환경에서 저장소 루트의 전용 가상환경을 사용합니다.

```sh
python3 -m venv .venv
.venv/bin/python -m pip install --only-binary=:all: -r requirements-python.txt
.venv/bin/python scripts/render_python.py video --style graphic-pop \
  --size 360x640 --fps 12 --out out/python/graphic-pop.mp4
```

6초·72프레임의 무음 MP4를 만듭니다. Python CLI는 `elastic-chase`, `graphic-pop`, `absurd-sitcom`을 지원합니다. 나머지 9종은 Canvas 갤러리 샘플과 제작 지침을 제공하며, Python으로 만들려면 해당 장면 작화 함수를 추가해야 합니다. 실제 숏츠는 샘플 위에 요청한 대본·장면·음향을 구현합니다.

생성 결과: [추격 카툰](https://trueshine.github.io/cartoon-shorts/docs/python/elastic-chase.mp4) · [그래픽 액션](https://trueshine.github.io/cartoon-shorts/docs/python/graphic-pop.mp4) · [과장 상황극](https://trueshine.github.io/cartoon-shorts/docs/python/absurd-sitcom.mp4)

## 예제와 검증

[`assets/starter/index.html`](assets/starter/index.html)을 브라우저에서 열면 **6초 무성 “귤 모자”**를 재생하고 탐색할 수 있습니다. 외부 이미지·폰트 없이 직접 그린 Canvas 캐릭터 예제이며 특정 작품을 재현한 완성 시리즈는 아닙니다.

검증 범위와 실행 결과는 [검증 기록](docs/validation.md)에 남깁니다. AI 서비스의 실제 생성 품질은 선택한 모델·입력 자산에 따라 달라지며, 이 저장소의 코드 렌더 검증과 구분합니다.

갤러리는 정적 파일만 사용합니다. `python3 -m http.server 8000`으로 로컬에서 열 수 있습니다. 브라우저 회귀 검사는 기존 화공의 Playwright 모듈을 사용합니다.

```sh
NODE_PATH="$HWAGONG_HOME/node_modules" node tests/gallery-check.cjs
.venv/bin/python -m unittest discover -s tests -p 'test_*.py'
```

## 구성

```text
SKILL.md                      스킬 진입점
agents/openai.yaml            Codex 표시 정보
styles/catalog.json          12개 스타일 등록부
index.html + gallery/        움직이는 웹 갤러리
references/style-presets.md   기본 세 가지 카툰 스타일
references/more-styles.md     추가 아홉 가지 카툰 스타일
references/story-and-series.md  세 콘텐츠 형식과 연재
references/code-production.md 코드 제작과 화공 연동
references/ai-production.md   AI·혼합 제작
references/python-production.md  Python 직접 작화
scripts/render_python.py     Skia 프레임·MP4 렌더 CLI
assets/starter/               원본 Canvas 예제
```

이 저장소의 원본 문서와 코드에는 [MIT 라이선스](LICENSE)를 적용합니다. 별도로 사용하는 화공과 외부 자산에는 각각의 라이선스가 적용됩니다.
