# 카툰 그림체 프리셋

사용자가 작품 이름을 말하면 해당 프리셋을 출발점으로 삼는다. 아래 수치와 색은 세로 숏츠 제작을 위한 제안값이다. 시리즈의 인물표나 사용자가 지정한 시대·시즌·장면 레퍼런스가 있으면 그쪽에 맞춘다. 대본의 장르와 그림체는 별개다. 같은 음식 배달 이야기도 세 가지 프리셋으로 다르게 연출할 수 있다.

고유 캐릭터로 시작할 때는 실루엣, 대표색, 표정을 나타내는 부위, 한 가지 소품을 먼저 정한다. 예시의 세 주인공은 각각 다른 디자인이다. 사용자가 팬아트나 특정 캐릭터를 지정하면 그 요청을 캐릭터 설정에 반영한다. 참고 작품을 공개 제작 노트에 적을 때는 시각적 영향으로 표기한다.

## elastic-chase · 톰과 제리풍 추격 슬랩스틱

**그림.** 콩처럼 휘는 몸통, 배 모양 골반, 끝이 가늘어지는 팔다리로 달리기 방향을 만든다. 둥근 주먹과 넓은 신발은 몸이 가려져도 행동을 설명한다. 예컨대 매표소의 족제비 직원은 긴 주둥이와 푸른 조끼, 넓은 황토색 구두로 구별한다. 흰자 두 개를 나란히 놓고 작은 동공이 먼저 움직인 뒤 주둥이가 따라가게 한다.

**색과 공간.** 따뜻한 먹갈색 외곽선(#382A2D), 꿀색 털(#E7AB56), 푸른 조끼(#416878), 버터색 바닥(#FAE3B4)을 시작 팔레트로 쓴다. 손발 끝으로 갈수록 선을 가늘게 하고 인물은 두세 단계의 셀 채색으로 마친다. 배경은 과슈로 칠한 듯 부드러운 면으로 나눈다. 추격로를 가로막는 문턱은 밝게 남기고, 뒤의 책장과 벽지는 명도를 서로 가깝게 맞춘다.

**움직임과 컷.** 24fps 타임라인에서 시선 이동 3프레임 → 뒤로 웅크리기 6프레임 → 2프레임 동안 발사 → 도착 자세 5프레임으로 한 동작을 시험한다. 빠른 구간에만 호를 따르는 잔상 한 장을 넣는다. 충돌 후 몸통이 먼저 멈추고 귀·꼬리가 두세 프레임 늦게 따라오게 한다. 세로 화면에서는 낮은 문턱에서 선반 위로 높이를 바꿔 추격 경로를 보여 준다. 장애물과 도착 지점을 한 숏 안에서 먼저 읽힌 뒤 충돌에서 짧게 멈춘다.

**코드.** 몸통을 베지어 곡선으로 그리고 발바닥을 변형의 기준점으로 둔다. 웅크릴 때 가로 폭을 키우고 높이를 줄인다. 도약은 포물선으로, 꼬리는 같은 곡선을 조금 늦게 따라가게 그린다. 예비·충돌·회복의 시간값을 컷 데이터에 두면 효과음도 같은 시각을 쓸 수 있다.

**AI 프롬프트 예시**

- 긍정: “Vertical 2D theatrical chase cartoon, lanky honey-colored weasel ticket clerk in a teal vest, painted station interior, tapering dark ink contour, readable curved silhouette. Locked wide shot: eyes track a runaway ticket, knees coil, one long upward smear, oversized shoes land on the shelf, tail catches up. Hold the landing.”
- 제외: “Photoreal fur, stiff puppet interpolation, continuous camera shake, full-frame motion blur, detailed wallpaper obscuring the ticket, costume changes between poses.”

## graphic-pop · 파워퍼프걸풍 그래픽 액션

**그림.** 머리와 몸 비례를 과감히 달리하고 한 캐릭터에 두세 가지 기본 도형만 반복한다. 예컨대 우편 로봇의 둥근 사각 얼굴에는 반달 눈과 한쪽 접힌 모서리를, 몸에는 작은 사다리꼴 우편함을 쓴다. 눈의 큰 색면과 동공의 방향이 감정을 담당한다. 손은 벙어리장갑처럼 생략해도 자세가 읽히게 만든다.

**색과 공간.** 검정에 가까운 균일한 외곽선(#171521), 자몽색(#FF6777), 하늘색(#51D5EB), 바닐라색(#FFEA93)을 시작점으로 둔다. 인물마다 대표색 한 면을 유지하고 명암은 필요할 때 한 단계만 쓴다. 빌딩은 겹친 직사각형과 반복 창문으로 정리한다. 액션 직전의 빈 공간은 다음 포즈가 들어갈 자리다.

**움직임과 컷.** 포즈 A를 4~6프레임 고정한 뒤 2프레임에 화면 대각선을 건너 포즈 B를 6프레임 읽힌다. 속도를 강조할 때는 보색의 평면 줄무늬나 길게 늘인 대표색 띠를 짧게 넣는다. 무표정한 정면 클로즈업에서 출발해 옥상 전경으로 자르면 거리와 속도가 함께 느껴진다. 한 화면에 인물이 여럿이면 돌진하는 방향과 덩어리 크기를 달리한다.

**코드.** 외곽선 두께를 도안 좌표에 고정하고 눈·얼굴·몸을 도형 그룹으로 나눈다. 돌진 전후의 위치·각도 키포즈를 두고 중간에는 이동만 빠르게 처리한다. 배경 도형의 색만 잠깐 반전하면 캐릭터 실루엣이 유지되는 충격 컷을 만들 수 있다.

**AI 프롬프트 예시**

- 긍정: “Graphic flat-color 2D superhero short in a vertical frame, small postal robot with a rounded square head, crescent eyes and a trapezoid mailbox torso. Bold uniform black outlines, grapefruit and cyan color blocks, angular city skyline. Hold a front-facing pose, snap into a diagonal launch, switch to a wide view, land and hold a clean silhouette.”
- 제외: “Airbrushed volume, textured ink, elaborate joints, realistic anatomy, lens bloom, indiscriminate speed lines, extra panels or onscreen lettering.”

## absurd-sitcom · 스폰지밥풍 엉뚱한 일상극

**그림.** 실루엣은 단순하게, 얼굴 안에서는 눈꺼풀·볼·입이 크게 변하게 설계한다. 예컨대 해저 분식집에서 일하는 민트색 소라 요리사는 비스듬한 나선 껍데기, 짧은 앞치마, 길쭉한 눈자루로 구별한다. 평소에는 선 두 개로 그리던 입술을 당황한 순간에만 떨리는 주름 세 개로 바꾼다.

**색과 공간.** 짙은 청록색 선(#244B51), 연민트색 몸(#88D6AB), 산호색 주방(#F17E73), 레몬색 조명(#F6D76C)을 기준으로 색 대비를 잡는다. 손으로 그린 듯 조금씩 다른 타원 창문과 비뚤어진 타일 줄눈을 둔다. 배경의 작은 기포와 솔 자국은 낮은 대비로 제한한다. 과장된 삽입 컷에만 붓자국과 가느다란 주름을 크게 드러낸다.

**움직임과 컷.** 소라가 수프에 소금을 한 알 떨어뜨린다. 투숏에서 앞치마를 털며 만족한 얼굴을 유지하다가, 동료의 시선이 멎으면 8~12프레임 정적을 둔다. 바로 다음 컷에서 소금 한 알에 매달린 땀방울을 극단적으로 확대한다. 환한 주방의 같은 투숏으로 복귀해 동료가 말없이 큰 숟가락을 꺼내며 마친다. 정적과 되돌아오는 구도가 웃음을 만드는 장면이므로 모든 프레임에 흔들림을 넣지 않는다.

**코드.** 기본 얼굴과 극단 표정을 별도의 눈·입 경로로 만들고 특정 비트에서 교체한다. 같은 배경 그리기 함수를 첫 컷과 마지막 컷이 공유하게 한다. 확대 삽입 컷은 기존 캐릭터를 단순히 키우기보다 별도의 상세 도안으로 그려 정보의 밀도를 바꾼다.

**AI 프롬프트 예시**

- 긍정: “Hand-drawn underwater workplace sitcom, mint spiral-shell cook with eyestalks and a short apron, coral tiled snack bar with uneven portholes. Stable medium two-shot. A single salt crystal drops, both cooks freeze. Cut to a startling painterly macro insert of a trembling droplet on the crystal, then back to the same two-shot for a tiny reaction.”
- 제외: “Realistic underwater optics, drifting camera in every shot, uniformly detailed skin in normal shots, dialogue captions baked into art, constantly bouncing idle poses, changing kitchen layout.”

## 조합

한 에피소드의 **형태와 색**을 맡을 주 프리셋 하나를 고른다. 부 프리셋에서는 **동작 또는 편집 기법 하나**를 가져온다. 예를 들어 그래픽 우편 로봇이 귤에 미끄러지는 숏이라면 `graphic-pop`의 사각 얼굴·눈·균일한 외곽선을 매 컷 유지하고, `elastic-chase`의 2프레임 잔상과 늦게 멈추는 소품 동작을 한 비트에만 적용한다. 스타일 시트에는 주 프리셋, 빌린 동작, 그대로 유지할 캐릭터 특징을 한 줄씩 적는다.
