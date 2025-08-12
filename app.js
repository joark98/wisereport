// 데이터 저장
const dashboardData = {
  "company_reports": [
    {
      "company_name": "신세계",
      "company_code": "004170",
      "institution": "상상인증권",
      "analyst": "김혜미",
      "investment_opinion": "BUY",
      "target_price": "220,000",
      "current_price": "171,300",
      "title": "2Q25 Review: QoQ 개선 전망",
      "summary": "2Q25매출액 yoy+5.6%, 영업이익 yoy-35.9%, 투자의견 BUY 및 목표주가 220,000원 유지"
    },
    {
      "company_name": "GS리테일",
      "company_code": "007070",
      "institution": "IBK투자증권",
      "analyst": "남성현",
      "investment_opinion": "매수",
      "target_price": "21,000",
      "current_price": "17,200",
      "title": "예상보다 선방",
      "summary": "2분기 당사 및 시장 추정치 상회, 3분기 이익 성장 폭 확대... 투자의견 매수, 목표주가 2.1만원 유지"
    },
    {
      "company_name": "롯데케미칼",
      "company_code": "011170",
      "institution": "하나증권",
      "analyst": "윤재성,김형준",
      "investment_opinion": "Neutral",
      "target_price": "75,000",
      "current_price": "62,200",
      "title": "여전히 부진한 흐름 지속",
      "summary": "2Q25 영업이익 컨센 하회. 정기보수 영향, 3Q25 전분기 대비 적자 소폭 축소, 하반기 관세 전쟁의 불확실성으로 구매 수요 약세 지속"
    },
    {
      "company_name": "삼성증권",
      "company_code": "016360",
      "institution": "한국투자증권",
      "analyst": "백두산,안현빈",
      "investment_opinion": "매수",
      "target_price": "86,000",
      "current_price": "70,000",
      "title": "긍정적인 대목",
      "summary": "순이익 2,346억원으로 컨센서스에 대체로 부합. 운용손익 양호, 목표주가 86,000원 유지. 조정을 기회로"
    },
    {
      "company_name": "롯데쇼핑",
      "company_code": "023530",
      "institution": "한국투자증권",
      "analyst": "김명주,전유나",
      "investment_opinion": "매수",
      "target_price": "94,000",
      "current_price": "70,400",
      "title": "2Q25 Review: 주가 조정 후 반등을 예상",
      "summary": "영업이익이 시장 기대치를 33.4% 하회... 아쉬운 실적으로 인한 주가 조정은 불가피. 하반기 업황 개선으로 주가 반등을 기대"
    },
    {
      "company_name": "LG유플러스",
      "company_code": "032640",
      "institution": "DB증권",
      "analyst": "신은정",
      "investment_opinion": "Buy",
      "target_price": "17,800",
      "current_price": "14,590",
      "title": "물 들어올 때 노 저어야지! 읏챠",
      "summary": "예상치 상회하는 양호한 실적, 3Q25에도 무선 실적 매우 좋을 것, TP 17,800원, 투자의견 BUY 유지"
    },
    {
      "company_name": "NAVER",
      "company_code": "035420",
      "institution": "DB증권",
      "analyst": "신은정",
      "investment_opinion": "Buy",
      "target_price": "346,000",
      "current_price": "229,500",
      "title": "실적 밸류 모두 양호. 엣지 한 스푼 필요",
      "summary": "시장 눈높이에 부합하는 실적, 하반기는 커머스 위주 탑라인 성장에 주목, TP 34.6만원, 투자의견 BUY 유지"
    }
  ],
  "industry_reports": [
    {
      "industry_name": "석유와가스",
      "institution": "하나증권",
      "analyst": "윤재성,김형준",
      "investment_opinion": "Overweight",
      "title": "Weekly Monitor: 1월부터 미국에서 사라진 중국 장갑",
      "summary": "WTI 68.28$/bbl(선/ +1.1$, +1.6%), Dubai 73.81$/bbl(현/+2.3$, +3.2%), 사우디 2025년 4월 OSP(Arab Light) 3.5$/bbl(MoM -0.4$)"
    },
    {
      "industry_name": "화학",
      "institution": "하나증권",
      "analyst": "윤재성,김형준",
      "investment_opinion": "Overweight",
      "title": "Weekly Monitor: 1월부터 미국에서 사라진 중국 장갑",
      "summary": "636$/톤. WoW -0.3%. 1주 하락// US 프로판(↑): 478$/톤. WoW +6.6%. 1주 상승. 사우디 3월 CP 615$/톤(MoM -3.1%)"
    },
    {
      "industry_name": "철강",
      "institution": "상상인증권",
      "analyst": "김진범",
      "investment_opinion": "비중확대",
      "title": "EU, 미국 따라 철강산업 보호에 동참",
      "summary": "EU, 수입산 철강제품에 대한 세이프가드 강화 발표, EU 역내 철강 산업 보호에 중점, 현지 가동률 및 제품가격 상승 전망"
    },
    {
      "industry_name": "건설",
      "institution": "신영증권",
      "analyst": "박세라",
      "investment_opinion": "",
      "title": "박세라의 건설이야기: Vol.254 워크아웃 1년 그 후",
      "summary": "워크아웃 개시 1년여만의 자본잠식 해소와 신규수주, PF 사업장 해소 및 추가 현금 확보에 주력"
    },
    {
      "industry_name": "기계",
      "institution": "유진투자증권",
      "analyst": "양승윤",
      "investment_opinion": "Overweight",
      "title": "위클리에요(로봇/방산/항공/조선) - 2025/03/17~2025/03/23",
      "summary": "[로봇] GR00T N1, [방산] READINESS 2030, [항공] 중국 단체 관광객 무비자 입국 추진"
    },
    {
      "industry_name": "반도체와반도체장비",
      "institution": "SK증권",
      "analyst": "한동희,박제민",
      "investment_opinion": "비중확대",
      "title": "SKH Long, MU Short 페어 구간",
      "summary": "마이크론 주가 8% 급락에 대한 해석, 반도체 비중 확대, 최선호주 SK 하이닉스 유지"
    },
    {
      "industry_name": "은행",
      "institution": "하나증권",
      "analyst": "최정욱,김현수",
      "investment_opinion": "Overweight",
      "title": "은행 Weekly - 올해들어 글로벌 대비 한국 은행주만 초과하락",
      "summary": "전주 은행주는 3.6% 상승해 반등세 지속. KOSPI 대비로는 소폭 초과상승"
    }
  ],
  "regular_reports": [
    {
      "report_type": "월간 시황",
      "institution": "미래에셋증권",
      "analyst": "리서치센터",
      "title": "2025년 8월 시장 전망",
      "summary": "하반기 경기 회복세와 함께 주식시장 상승 기대, 금리 인하 사이클 진입으로 성장주 선호"
    },
    {
      "report_type": "주간 전략",
      "institution": "삼성증권",
      "analyst": "전략팀",
      "title": "Week Ahead: 실적 시즌 본격화",
      "summary": "2Q 실적 발표 집중, 컨센서스 상회 기업 중심으로 선별적 접근 필요"
    },
    {
      "report_type": "일간 브리핑",
      "institution": "한국투자증권",
      "analyst": "데일리팀",
      "title": "Daily Market Brief",
      "summary": "외국인 순매수 지속, 개인 매도세 완화로 지수 상승 동력 확보"
    }
  ],
  "last_updated": "2025-08-11"
};

// 전역 변수
let currentTab = 'company';

// 초기화 함수
function init() {
    updateTotalReports();
    updateLastUpdateDate();
    setupEventListeners();
    renderCurrentTab();
}

// 이벤트 리스너 설정
function setupEventListeners() {
    // 탭 버튼 클릭
    document.querySelectorAll('.tab-button').forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const tabName = e.target.dataset.tab;
            switchTab(tabName);
        });
    });

    // 검색 입력
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }

    // 필터 변경
    const opinionFilter = document.getElementById('opinionFilter');
    if (opinionFilter) {
        opinionFilter.addEventListener('change', handleFilter);
    }

    // 모달 외부 클릭으로 닫기
    const modal = document.getElementById('detailModal');
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    // ESC 키로 모달 닫기
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const modal = document.getElementById('detailModal');
            if (modal && !modal.classList.contains('hidden')) {
                closeModal();
            }
        }
    });
}

// 탭 전환
function switchTab(tabName) {
    currentTab = tabName;
    
    // 탭 버튼 활성화
    document.querySelectorAll('.tab-button').forEach(button => {
        button.classList.remove('active');
        if (button.dataset.tab === tabName) {
            button.classList.add('active');
        }
    });

    // 탭 내용 표시
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    
    const targetTab = document.getElementById(`${tabName}-tab`);
    if (targetTab) {
        targetTab.classList.add('active');
    }

    // 검색창 플레이스홀더 변경
    updateSearchPlaceholder();

    // 현재 탭 렌더링
    renderCurrentTab();
}

// 검색창 플레이스홀더 업데이트
function updateSearchPlaceholder() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;

    const placeholders = {
        company: '기업명, 제목으로 검색...',
        industry: '산업명, 제목으로 검색...',
        regular: '리포트 유형, 제목으로 검색...'
    };
    searchInput.placeholder = placeholders[currentTab] || '검색...';
}

// 검색 처리
function handleSearch() {
    renderCurrentTab();
}

// 필터 처리
function handleFilter() {
    renderCurrentTab();
}

// 현재 탭 렌더링
function renderCurrentTab() {
    const searchInput = document.getElementById('searchInput');
    const opinionFilter = document.getElementById('opinionFilter');
    
    const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
    const selectedOpinion = opinionFilter ? opinionFilter.value : '';

    switch (currentTab) {
        case 'company':
            renderCompanyReports(searchTerm, selectedOpinion);
            break;
        case 'industry':
            renderIndustryReports(searchTerm, selectedOpinion);
            break;
        case 'regular':
            renderRegularReports(searchTerm, selectedOpinion);
            break;
    }
}

// 기업 리포트 렌더링
function renderCompanyReports(searchTerm = '', opinionFilter = '') {
    const tbody = document.getElementById('companyTableBody');
    if (!tbody) return;

    let reports = [...dashboardData.company_reports];

    // 필터링
    if (searchTerm) {
        reports = reports.filter(report => 
            report.company_name.toLowerCase().includes(searchTerm) ||
            report.title.toLowerCase().includes(searchTerm)
        );
    }

    if (opinionFilter) {
        reports = reports.filter(report => report.investment_opinion === opinionFilter);
    }

    tbody.innerHTML = '';

    reports.forEach((report) => {
        const row = createCompanyRow(report);
        tbody.appendChild(row);
    });
}

// 산업 리포트 렌더링
function renderIndustryReports(searchTerm = '', opinionFilter = '') {
    const tbody = document.getElementById('industryTableBody');
    if (!tbody) return;

    let reports = [...dashboardData.industry_reports];

    // 필터링
    if (searchTerm) {
        reports = reports.filter(report => 
            report.industry_name.toLowerCase().includes(searchTerm) ||
            report.title.toLowerCase().includes(searchTerm)
        );
    }

    if (opinionFilter) {
        reports = reports.filter(report => report.investment_opinion === opinionFilter);
    }

    tbody.innerHTML = '';

    reports.forEach((report) => {
        const row = createIndustryRow(report);
        tbody.appendChild(row);
    });
}

// 정기 리포트 렌더링
function renderRegularReports(searchTerm = '', opinionFilter = '') {
    const tbody = document.getElementById('regularTableBody');
    if (!tbody) return;

    let reports = [...dashboardData.regular_reports];

    // 필터링
    if (searchTerm) {
        reports = reports.filter(report => 
            report.report_type.toLowerCase().includes(searchTerm) ||
            report.title.toLowerCase().includes(searchTerm)
        );
    }

    tbody.innerHTML = '';

    reports.forEach((report) => {
        const row = createRegularRow(report);
        tbody.appendChild(row);
    });
}

// 기업 리포트 행 생성
function createCompanyRow(report) {
    const row = document.createElement('tr');
    
    const targetPrice = parseFloat(report.target_price.replace(/,/g, ''));
    const currentPrice = parseFloat(report.current_price.replace(/,/g, ''));
    const percentage = ((targetPrice - currentPrice) / currentPrice * 100).toFixed(1);
    const percentageClass = percentage >= 0 ? 'positive' : 'negative';

    row.innerHTML = `
        <td>
            <span class="company-name">${report.company_name}</span>
            <span class="company-code">(${report.company_code})</span>
        </td>
        <td>
            <span class="institution">${report.institution}</span>
            <span class="analyst">${report.analyst}</span>
        </td>
        <td>
            <span class="investment-opinion ${getOpinionClass(report.investment_opinion)}">${report.investment_opinion}</span>
        </td>
        <td class="price">${report.target_price}원</td>
        <td class="price">${report.current_price}원</td>
        <td class="percentage ${percentageClass}">${percentage >= 0 ? '+' : ''}${percentage}%</td>
        <td class="report-title">${report.title}</td>
        <td class="report-summary">${report.summary}</td>
    `;

    row.style.cursor = 'pointer';
    row.addEventListener('click', () => showModal('company', report));
    return row;
}

// 산업 리포트 행 생성
function createIndustryRow(report) {
    const row = document.createElement('tr');
    
    row.innerHTML = `
        <td class="company-name">${report.industry_name}</td>
        <td>
            <span class="institution">${report.institution}</span>
            <span class="analyst">${report.analyst}</span>
        </td>
        <td>
            <span class="investment-opinion ${getOpinionClass(report.investment_opinion)}">${report.investment_opinion || '-'}</span>
        </td>
        <td class="report-title">${report.title}</td>
        <td class="report-summary">${report.summary}</td>
    `;

    row.style.cursor = 'pointer';
    row.addEventListener('click', () => showModal('industry', report));
    return row;
}

// 정기 리포트 행 생성
function createRegularRow(report) {
    const row = document.createElement('tr');
    
    row.innerHTML = `
        <td>
            <span class="report-type ${getReportTypeClass(report.report_type)}">${report.report_type}</span>
        </td>
        <td>
            <span class="institution">${report.institution}</span>
            <span class="analyst">${report.analyst}</span>
        </td>
        <td class="report-title">${report.title}</td>
        <td class="report-summary">${report.summary}</td>
    `;

    row.style.cursor = 'pointer';
    row.addEventListener('click', () => showModal('regular', report));
    return row;
}

// 투자의견 클래스 반환
function getOpinionClass(opinion) {
    if (!opinion) return '';
    
    const lowerOpinion = opinion.toLowerCase();
    if (lowerOpinion.includes('buy') || lowerOpinion.includes('매수') || lowerOpinion.includes('overweight') || lowerOpinion.includes('비중확대')) {
        return 'buy';
    }
    if (lowerOpinion.includes('neutral') || lowerOpinion.includes('중립')) {
        return 'neutral';
    }
    return 'overweight';
}

// 리포트 타입 클래스 반환
function getReportTypeClass(reportType) {
    if (reportType.includes('월간')) return 'monthly';
    if (reportType.includes('주간')) return 'weekly';
    if (reportType.includes('일간')) return 'daily';
    return 'monthly';
}

// 모달 표시
function showModal(type, data) {
    const modal = document.getElementById('detailModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');

    if (!modal || !modalTitle || !modalBody) return;

    let content = '';
    
    if (type === 'company') {
        modalTitle.textContent = `${data.company_name} (${data.company_code})`;
        content = `
            <div class="modal-field">
                <span class="modal-field-label">증권사/애널리스트</span>
                <div class="modal-field-value">${data.institution} / ${data.analyst}</div>
            </div>
            <div class="modal-field">
                <span class="modal-field-label">투자의견</span>
                <div class="modal-field-value">
                    <span class="investment-opinion ${getOpinionClass(data.investment_opinion)}">${data.investment_opinion}</span>
                </div>
            </div>
            <div class="modal-field">
                <span class="modal-field-label">목표주가</span>
                <div class="modal-field-value">${data.target_price}원</div>
            </div>
            <div class="modal-field">
                <span class="modal-field-label">현재주가</span>
                <div class="modal-field-value">${data.current_price}원</div>
            </div>
            <div class="modal-field">
                <span class="modal-field-label">제목</span>
                <div class="modal-field-value">${data.title}</div>
            </div>
            <div class="modal-field">
                <span class="modal-field-label">요약</span>
                <div class="modal-field-value">${data.summary}</div>
            </div>
        `;
    } else if (type === 'industry') {
        modalTitle.textContent = data.industry_name;
        content = `
            <div class="modal-field">
                <span class="modal-field-label">증권사/애널리스트</span>
                <div class="modal-field-value">${data.institution} / ${data.analyst}</div>
            </div>
            <div class="modal-field">
                <span class="modal-field-label">투자의견</span>
                <div class="modal-field-value">
                    <span class="investment-opinion ${getOpinionClass(data.investment_opinion)}">${data.investment_opinion || '-'}</span>
                </div>
            </div>
            <div class="modal-field">
                <span class="modal-field-label">제목</span>
                <div class="modal-field-value">${data.title}</div>
            </div>
            <div class="modal-field">
                <span class="modal-field-label">요약</span>
                <div class="modal-field-value">${data.summary}</div>
            </div>
        `;
    } else if (type === 'regular') {
        modalTitle.textContent = data.report_type;
        content = `
            <div class="modal-field">
                <span class="modal-field-label">증권사/애널리스트</span>
                <div class="modal-field-value">${data.institution} / ${data.analyst}</div>
            </div>
            <div class="modal-field">
                <span class="modal-field-label">제목</span>
                <div class="modal-field-value">${data.title}</div>
            </div>
            <div class="modal-field">
                <span class="modal-field-label">요약</span>
                <div class="modal-field-value">${data.summary}</div>
            </div>
        `;
    }

    modalBody.innerHTML = content;
    modal.classList.remove('hidden');
}

// 모달 닫기
function closeModal() {
    const modal = document.getElementById('detailModal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

// 총 리포트 수 업데이트
function updateTotalReports() {
    const totalElement = document.getElementById('totalReports');
    if (totalElement) {
        const total = dashboardData.company_reports.length + 
                      dashboardData.industry_reports.length + 
                      dashboardData.regular_reports.length;
        totalElement.textContent = total;
    }
}

// 마지막 업데이트 날짜 업데이트
function updateLastUpdateDate() {
    const dateElement = document.getElementById('lastUpdateDate');
    if (dateElement) {
        dateElement.textContent = dashboardData.last_updated;
    }
}

// 페이지 로드 시 초기화
document.addEventListener('DOMContentLoaded', init);