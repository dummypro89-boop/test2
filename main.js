// Web Component: Reservation Widget
class ReservationWidget extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.render();
    }

    render() {
        // Mock Reservation Data
        const reservation = {
            date: '2026-02-03', // Tomorrow
            time: '18:00',
            class: 'Reformer Pilates (Intermediate)'
        };

        const now = new Date(); // Current time 2026-02-02
        // Logic: Cancel allowed if current time < previous day 22:00
        // For simulation: "Previous day 22:00" relative to the reservation.
        const resDate = new Date(reservation.date + 'T' + reservation.time);
        const deadline = new Date(resDate);
        deadline.setDate(deadline.getDate() - 1);
        deadline.setHours(22, 0, 0, 0);

        const canCancel = now < deadline;

        const statusMessage = canCancel 
            ? `<span class="status-ok">변경/취소 가능 (전일 22:00까지)</span>` 
            : `<span class="status-locked">변경/취소 불가 (마감)</span>`;

        const btnState = canCancel ? '' : 'disabled';

        this.shadowRoot.innerHTML = `
        <style>
            :host {
                display: block;
                font-family: 'Lato', sans-serif;
            }
            .card {
                background: #fff;
                padding: 30px;
                border-radius: 12px;
                box-shadow: 0 4px 20px rgba(74, 64, 54, 0.08);
                border: 1px solid #EAE4D3;
                text-align: center;
            }
            h3 {
                font-family: 'Cormorant Garamond', serif;
                font-size: 1.8rem;
                color: #4A4036;
                margin-bottom: 20px;
            }
            .info-row {
                margin: 10px 0;
                font-size: 1.1rem;
                color: #7D7063;
            }
            .info-highlight {
                color: #B09B7F;
                font-weight: 700;
            }
            .status-ok { color: #4CAF50; font-size: 0.9rem; }
            .status-locked { color: #D32F2F; font-size: 0.9rem; }
            
            .actions {
                margin-top: 25px;
                display: flex;
                gap: 10px;
                justify-content: center;
            }
            button {
                padding: 10px 20px;
                border: none;
                border-radius: 6px;
                cursor: pointer;
                font-size: 1rem;
                transition: background 0.3s;
            }
            button.primary {
                background-color: #4A4036;
                color: #fff;
            }
            button.primary:hover { background-color: #635649; }
            button:disabled {
                background-color: #ccc;
                cursor: not-allowed;
            }
            .notice {
                margin-top: 15px;
                font-size: 0.85rem;
                color: #999;
            }
        </style>
        <div class="card">
            <h3>나의 예약 현황</h3>
            <div class="info-row">날짜: <span class="info-highlight">${reservation.date}</span></div>
            <div class="info-row">시간: <span class="info-highlight">${reservation.time}</span></div>
            <div class="info-row">수업: ${reservation.class}</div>
            <div class="info-row">${statusMessage}</div>
            
            <div class="actions">
                <button class="primary" ${btnState}>예약 변경</button>
                <button class="primary" ${btnState} style="background-color: #d9534f;">예약 취소</button>
            </div>
            <p class="notice">* 예약 변경 및 취소는 수업 전일 22:00까지만 가능합니다.</p>
        </div>
        `;
    }
}
customElements.define('reservation-widget', ReservationWidget);

// Web Component: Condition Tracker
class ConditionTracker extends HTMLElement {
    constructor() { super(); this.attachShadow({ mode: 'open' }); }
    connectedCallback() {
        this.shadowRoot.innerHTML = `
        <style>
            :host { display: block; font-family: 'Lato', sans-serif; }
            .container {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 20px;
            }
            @media(max-width: 768px) { .container { grid-template-columns: 1fr; } }
            
            .card {
                background: #FAF8F5;
                padding: 25px;
                border-radius: 12px;
                border: 1px solid #EAE4D3;
            }
            h3 { font-family: 'Cormorant Garamond', serif; color: #4A4036; margin-bottom: 15px; }
            
            .tag-group { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 15px; }
            .tag {
                padding: 6px 14px;
                background: #fff;
                border: 1px solid #ddd;
                border-radius: 20px;
                cursor: pointer;
                transition: all 0.2s;
            }
            .tag:hover, .tag.selected {
                background: #B09B7F;
                color: #fff;
                border-color: #B09B7F;
            }
            textarea {
                width: 100%;
                padding: 10px;
                border: 1px solid #ddd;
                border-radius: 6px;
                resize: vertical;
                min-height: 80px;
                font-family: inherit;
            }
            button {
                margin-top: 10px;
                padding: 8px 16px;
                background: #4A4036;
                color: #fff;
                border: none;
                border-radius: 6px;
                cursor: pointer;
            }
        </style>
        <div class="container">
            <div class="card">
                <h3>오늘의 컨디션</h3>
                <div class="tag-group">
                    <span class="tag">개운함</span>
                    <span class="tag">피곤함</span>
                    <span class="tag">몸이 무거움</span>
                    <span class="tag">두통</span>
                    <span class="tag">소화불량</span>
                </div>
                <textarea placeholder="특이사항을 입력해주세요."></textarea>
                <button>저장하기</button>
            </div>
            <div class="card">
                <h3>불편한 부위 체크</h3>
                <div class="tag-group">
                    <span class="tag">목</span>
                    <span class="tag">어깨</span>
                    <span class="tag">허리</span>
                    <span class="tag">골반</span>
                    <span class="tag">무릎</span>
                    <span class="tag">손목/발목</span>
                </div>
                <textarea placeholder="통증의 정도나 위치를 상세히 적어주세요."></textarea>
                <button>저장하기</button>
            </div>
        </div>
        `;
        
        // Simple Interaction logic
        this.shadowRoot.querySelectorAll('.tag').forEach(tag => {
            tag.addEventListener('click', () => {
                tag.classList.toggle('selected');
            });
        });
    }
}
customElements.define('condition-tracker', ConditionTracker);

// Web Component: Director Intro
class DirectorIntro extends HTMLElement {
    constructor() { super(); this.attachShadow({ mode: 'open' }); }
    connectedCallback() {
        this.shadowRoot.innerHTML = `
        <style>
            :host { display: block; }
            .profile {
                display: flex;
                align-items: center;
                gap: 40px;
                background: #fff;
                padding: 40px;
                border-radius: 12px;
                box-shadow: 0 10px 30px rgba(74, 64, 54, 0.05);
            }
            @media(max-width: 768px) { .profile { flex-direction: column; text-align: center; } }
            
            img {
                width: 200px;
                height: 250px;
                object-fit: cover;
                border-radius: 100px 100px 0 0; /* Arch shape */
                box-shadow: 10px 10px 0px #EAE4D3;
            }
            
            .content { flex: 1; font-family: 'Lato', sans-serif; }
            h3 {
                font-family: 'Cormorant Garamond', serif;
                font-size: 2rem;
                color: #4A4036;
                margin-bottom: 10px;
            }
            .title {
                color: #B09B7F;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 1px;
                margin-bottom: 20px;
                display: block;
            }
            p { margin-bottom: 15px; color: #555; }
            ul { list-style: none; padding: 0; margin-top: 20px; }
            li { margin-bottom: 5px; color: #777; }
            li::before { content: '• '; color: #B09B7F; }
        </style>
        <div class="profile">
            <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=2576&auto=format&fit=crop" alt="Director">
            <div class="content">
                <h3>Jane Doe</h3>
                <span class="title">Head Director</span>
                <p>회원님들의 건강한 라이프스타일을 위해 끊임없이 연구합니다. 클래식 필라테스의 정수와 현대적인 재활 이론을 접목하여 최상의 수업을 제공합니다.</p>
                <ul>
                    <li>국제 필라테스 지도자 자격 (PMA-CPT)</li>
                    <li>물리치료사 면허 보유</li>
                    <li>전) XX 대학병원 재활센터 근무</li>
                    <li>10년 이상의 임상 및 티칭 경력</li>
                </ul>
            </div>
        </div>
        `;
    }
}
customElements.define('director-intro', DirectorIntro);

// Web Component: Class List
class ClassList extends HTMLElement {
    constructor() { super(); this.attachShadow({ mode: 'open' }); }
    connectedCallback() {
        this.shadowRoot.innerHTML = `
        <style>
            :host { display: block; }
            .grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                gap: 20px;
            }
            .class-card {
                background: #FAF8F5;
                border-radius: 8px;
                overflow: hidden;
                transition: transform 0.3s;
                border: 1px solid #eee;
            }
            .class-card:hover { transform: translateY(-5px); }
            .img-placeholder {
                height: 180px;
                background-color: #ddd;
                background-position: center;
                background-size: cover;
            }
            .content { padding: 20px; font-family: 'Lato', sans-serif; }
            h4 { font-family: 'Cormorant Garamond', serif; font-size: 1.4rem; color: #4A4036; margin-bottom: 10px; }
            p { font-size: 0.95rem; color: #666; margin-bottom: 15px; line-height: 1.5; }
            .tag {
                font-size: 0.8rem;
                background: #EAE4D3;
                padding: 4px 8px;
                border-radius: 4px;
                color: #4A4036;
            }
        </style>
        <div class="grid">
            <div class="class-card">
                <div class="img-placeholder" style="background-image: url('https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=2670&auto=format&fit=crop')"></div>
                <div class="content">
                    <h4>1:1 Private Lesson</h4>
                    <p>개인의 체형과 목적에 맞춘 프라이빗 맞춤형 수업입니다. 재활, 산전산후, 체형교정에 탁월합니다.</p>
                    <span class="tag">50분</span>
                </div>
            </div>
            <div class="class-card">
                <div class="img-placeholder" style="background-image: url('https://plus.unsplash.com/premium_photo-1661601666679-b1d5440623f9?q=80&w=2670&auto=format&fit=crop')"></div>
                <div class="content">
                    <h4>2:1 Duet Lesson</h4>
                    <p>친구, 가족, 연인과 함께 즐기는 듀엣 수업입니다. 함께 동기부여하며 즐겁게 운동할 수 있습니다.</p>
                    <span class="tag">50분</span>
                </div>
            </div>
            <div class="class-card">
                <div class="img-placeholder" style="background-image: url('https://images.unsplash.com/photo-1552196563-55cd4e45efb3?q=80&w=2526&auto=format&fit=crop')"></div>
                <div class="content">
                    <h4>4:1 Group Lesson</h4>
                    <p>소규모 그룹 수업으로, 리포머와 체어를 이용한 다양한 시퀀스를 합리적인 가격에 경험할 수 있습니다.</p>
                    <span class="tag">50분</span>
                </div>
            </div>
        </div>
        `;
    }
}
customElements.define('class-list', ClassList);

// Web Component: Diet Info
class DietInfo extends HTMLElement {
    constructor() { super(); this.attachShadow({ mode: 'open' }); }
    connectedCallback() {
        this.shadowRoot.innerHTML = `
        <style>
            :host { display: block; font-family: 'Lato', sans-serif; }
            .box {
                background: #fff;
                padding: 30px;
                border-left: 5px solid #B09B7F;
                box-shadow: 0 4px 15px rgba(0,0,0,0.05);
            }
            h3 { font-family: 'Cormorant Garamond', serif; font-size: 1.8rem; margin-bottom: 15px; color: #4A4036; }
            p { margin-bottom: 15px; color: #555; }
            .tip { font-weight: bold; color: #B09B7F; }
        </style>
        <div class="box">
            <h3>Pilates & Nutrition</h3>
            <p>필라테스는 코어 근육을 강화하고 대사를 증진시키지만, 건강한 식단이 병행될 때 가장 큰 효과를 발휘합니다.</p>
            <p><span class="tip">Tip:</span> 운동 전 가벼운 탄수화물 섭취는 에너지를 공급하며, 운동 후 30분 이내의 단백질 섭취는 근육 회복을 돕습니다.</p>
            <p>회원님들의 체질에 맞는 식단 가이드를 1:1 수업 시 제공해 드립니다.</p>
        </div>
        `;
    }
}
customElements.define('diet-info', DietInfo);

// Web Component: Q&A Section
class QaSection extends HTMLElement {
    constructor() { super(); this.attachShadow({ mode: 'open' }); }
    connectedCallback() {
        this.shadowRoot.innerHTML = `
        <style>
            :host { display: block; font-family: 'Lato', sans-serif; }
            .accordion-item {
                background: #fff;
                margin-bottom: 10px;
                border: 1px solid #EAE4D3;
                border-radius: 6px;
                overflow: hidden;
            }
            .question {
                width: 100%;
                text-align: left;
                padding: 15px 20px;
                background: none;
                border: none;
                cursor: pointer;
                font-size: 1.05rem;
                font-weight: 600;
                color: #4A4036;
                display: flex;
                justify-content: space-between;
                align-items: center;
                transition: background 0.2s;
            }
            .question:hover { background: #FAF8F5; }
            .answer {
                padding: 0 20px;
                max-height: 0;
                overflow: hidden;
                transition: max-height 0.3s ease-out, padding 0.3s ease;
                background: #FAF8F5;
                color: #666;
            }
            .answer.open {
                padding: 15px 20px;
                max-height: 200px; /* Adjust based on content */
            }
            .icon { font-size: 1.2rem; transition: transform 0.3s; }
            .question.active .icon { transform: rotate(180deg); }
        </style>
        
        <div class="accordion-item">
            <button class="question">필라테스가 처음인데 그룹수업이 가능할까요? <span class="icon">▾</span></button>
            <div class="answer">
                네, 가능합니다! 하지만 기구 사용법과 기초 호흡법을 익히기 위해 1:1 개인레슨을 3~5회 정도 먼저 수강하신 후 그룹수업에 참여하시는 것을 권장드립니다.
            </div>
        </div>
        <div class="accordion-item">
            <button class="question">임산부도 운동이 가능한가요? <span class="icon">▾</span></button>
            <div class="answer">
                물론입니다. 산전 필라테스는 임신 중 발생하는 통증 완화와 순산에 큰 도움이 됩니다. 다만, 안정기(12주) 이후부터 의사 소견 하에 진행하는 것이 좋습니다.
            </div>
        </div>
        <div class="accordion-item">
            <button class="question">예약 취소는 언제까지 가능한가요? <span class="icon">▾</span></button>
            <div class="answer">
                모든 수업의 예약 변경 및 취소는 수업 전일 22:00까지 가능합니다. 이후에는 차감이 진행되니 양해 부탁드립니다.
            </div>
        </div>
        `;

        this.shadowRoot.querySelectorAll('.question').forEach(btn => {
            btn.addEventListener('click', () => {
                const answer = btn.nextElementSibling;
                btn.classList.toggle('active');
                answer.classList.toggle('open');
            });
        });
    }
}
customElements.define('qa-section', QaSection);
