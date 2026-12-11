# yhlarchitects.github.io

## 여행 중 일정 바꾸기 (VIA, 클라우드 Claude용)

사용자가 여행 중에 「다음 일정 빼줘」, 「카페 2시간 넣어줘」처럼 말하면 그 도시의 `via/<도시>/plan.json` 하나만 고친다. 부다페스트는 `via/budapest/plan.json`.

- 다른 파일은 고치지 않는다. `index.html`·`app.*.js` 는 빌드 결과물이라 여기서 고쳐도 다음 공개 때 덮인다.
- 모양
  - `rev`: 정수. 고칠 때마다 1 올린다. 폰은 rev 가 오를 때만 새로 받는다.
  - `updated`: 고친 날 `YYYY-MM-DD`. `note`: 폰 알림에 뜨는 한 줄(예: "26일 오후를 쉬게").
  - `days`: `{"d25":[…], "d26":[…]}`. 항목은 `{"t":"16:00","h":"제목","p":"설명","place":"장소 id","d":120}`.
    - `t` 가 없으면 시간 미정, `d`(분)가 없으면 장소 갈래의 기본 길이.
    - 장소 없이 직접 쓴 일정은 `"k":"free"` 를 붙인다.
    - `place` 는 `via/<도시>/index.html` 안 `id="data"` JSON 의 `places[].id` 중 하나만 쓴다.
  - `pool`: 날을 아직 안 정한 장소 id 목록.
- 시간은 현지 시각(부다페스트 UTC+1). 「지금」, 「다음」이 어느 일정인지 애매하면 고치기 전에 묻는다.
- 고친 뒤 `python tools/check-plan.py via/<도시>/plan.json` 로 점검하고, 커밋해서 지금 브랜치(claude/…)에 push 한다. main 으로 옮기고 사이트에 올리는 일은 `.github/workflows/claude-plan.yml` 이 한다(2~3분). main 에 직접 push 하지 않는다.
- 답에는 뺀 것과 넣은 것을 시간순으로 짧게 적는다.
