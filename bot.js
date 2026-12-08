const modalData = {
    'alcohol': {
        icon: '🍷',
        title: 'משקאות אלכוהוליים / יינות',
        body: `הפטור הינו לנוסע מעל גיל 18 במגבלות הבאות:
            <ul>
                <li><strong>משקה חריף (ויסקי/וודקה וכו'):</strong> עד 1 ליטר בלבד.</li>
                <li><strong>יין:</strong> עד 2 ליטר בלבד.</li>
            </ul>
            <div class="example-box">
                <strong>💡 דוגמה:</strong><br>
                אם הבאתם כמות יין של 3 ליטר, חרגתם מהכמות המותרת ויש לעבור במסלול האדום. לא ניתן להביא "קצת יותר" ללא הצהרה! 
            </div>`
    },
    'tobacco': {
        icon: '🚬',
        title: 'טבק, סיגריות וסיגריות אלקטרוניות',
        body: `הפטור ניתן לנוסע מעל גיל 18. <strong>שימו לב: הפטור מאפשר להביא פריט אחד בלבד מהרשימה הבאה (לא ניתן להביא גם וגם!):</strong>
            <ul>
                <li><strong>סיגריות רגילות:</strong> "פאקט" אחד בלבד (מוגבל עד 200 סיגריות בודדות בכל הפאקט).</li>
                <li><strong>מוצרי טבק אחרים (לגלגול/סיגרים):</strong> עד 250 גרם.</li>
                <li><strong>סיגריות אלקטרוניות חד פעמיות (Vape):</strong> עד 5 יחידות.</li>
                <li><strong>נוזל מילוי לסיגריה אלקטרונית:</strong> עד 10 מ"ל.</li>
            </ul>
            <div class="example-box">
                <strong>💡 שימו לב:</strong><br>
                על פי חוק, מותר להכניס לישראל רק <strong>מוצרי טבק ועישון</strong> הנושאים את אזהרות משרד הבריאות בעברית. ההחרגה היחידה היא למוצרים המובאים <strong>במסגרת הפטור האישי בלבד</strong> (למשל פאקט בודד). כל חריגה מהכמות הפטורה אסורה, כיוון שאינה עומדת בדרישות הסימון!
            </div>`
    },
    'perfume': {
        icon: '✨',
        title: 'בשמים',
        body: `הפטור ממס ניתן לנוסע (מגיל שנתיים ומעלה):
            <ul>
                <li><strong>תמרוקים כוהליים (בשמים):</strong> עד 1/4 ליטר (250 מ"ל) לנוסע.</li>
                <li><strong>מוצרי קוסמטיקה אחרים:</strong> נכללים במכסת ה-$200 הכללית.</li>
            </ul>`
    },
    'clothes': {
        icon: '👕',
        title: 'הלבשה והנעלה',
        body: `הנחיות הפטור להלבשה והנעלה:
            <ul>
                <li><strong>לשימוש עצמי:</strong> פריטי הלבשה והנעלה המיועדים לשימושכם העצמי - פטורים ואינם מוגבלים בסכום.</li>
                <li><strong>מתנות ופריטים אחרים:</strong> פריטים שאינם לשימושכם העצמי נכללים במכסה הכללית של עד $200.</li>
            </ul>
            <div class="example-box">
                <strong>💡 דגש:</strong><br>
                גם בפריטים לשימוש אישי, על הכמות להיות סבירה כמטען יד של נוסע ולצרכיו. כמות מסחרית (למשל 20 חולצות זהות) עלולה להיחשב לייבוא מסחרי ולחייב תשלום מס.
            </div>`
    },
    'food': {
        icon: '🍏',
        title: 'צרכי מזון',
        body: `במסגרת פטור ה-200$, ניתן להביא מזון בתנאים הבאים:
            <ul>
                <li><strong>מזון יבש / מעובד:</strong> עד 3 ק"ג סך הכל, ולא יותר מ-1 ק"ג מכל סוג מזון.</li>
                <li><strong>תוצרת טרייה:</strong> חל איסור מוחלט על פירות, ירקות וצמחים חיים!</li>
            </ul>
            <div class="example-box">
                <strong>⚠️ חוקיות ייבוא:</strong><br>
                ייבוא המזון כפוף להוראות משרד הכלכלה. למידע נוסף ניתן לבדוק ב<a href="https://www.gov.il/he/pages/faq_personal_import" target="_blank" style="color:var(--accent-blue);">אתר משרד הכלכלה</a>.
            </div>`
    },
    'exemption200': {
        icon: '💵',
        title: 'פטור אישי עד $200',
        body: `כל פריט שאינו נכלל בקטגוריות האחרות, יכול לקבל פטור במידה ואינו חורג מסכום של 200$ והוא לשימוש עצמי.
            <ul>
                <li><strong>סכום:</strong> עד 200$ לאדם.</li>
                <li><strong>כלל איחוד פטורים:</strong> הפטור הינו אישי ולא ניתן לצרף פטורים של מספר נוסעים כדי להביא מוצר אחד יקר.</li>
            </ul>
            <div class="example-box">
                <strong>💡 שימו לב:</strong><br>
                אם הבאתם מוצר שערכו מעל 200$, תצטרכו לשלם את מלוא המיסים על <strong>כל ערכו</strong> ולא רק על ההפרש.
            </div>`
    },
    // --- Prohibited Items Modal Data ---
    'weapons': {
        icon: '🔫',
        title: 'נשק ותחמושת',
        body: `איסור ייבוא נשק, תחמושת וחומרים נפיצים ללא היתר מיוחד מהמשרד לביטחון לאומי וצה"ל.
            <ul>
                <li><strong>איירסופט ורוגטקות:</strong> חל איסור על ייבוא כלי איירסופט וחלקיהם וכן רוגטקות.</li>
                <li><strong>נשק קר וכלי תקיפה:</strong> אגרופנים וכלי תקיפה אחרים אסורים גם הם.</li>
                <li><strong>חיקויים:</strong> צעצועים הנראים כנשק אמיתי עלולים להיחשב כאסורים.</li>
            </ul>`
    },
    'dangerousDrugs': {
        icon: '💉',
        title: 'סמים ומכשירי עישון',
        body: `איסור גורף על ייבוא סמים מסוכנים וכלים המיועדים לשימוש בהם.
            <ul>
                <li><strong>קנאביס:</strong> כולל קנאביס רפואי - חל איסור גורף על ייבוא, <strong>גם אם</strong> קיים היתר פרטני ממשרד הבריאות.</li>
                <li><strong>כלים לשימוש בסם:</strong> חל איסור מוחלט על ייבוא באנגים, מקטרות ייעודיות וכל כלי שעיקר שימושו הוא לצריכת סם.</li>
                <li><strong>ענישה:</strong> עבירות סמים גוררות הליכים פליליים חמורים.</li>
            </ul>`
    },
    'plants': {
        icon: '🌱',
        title: 'פירות, צמחים וזרעים',
        links: [
            { label: '🌐 משרד החקלאות - הנחיות יבוא פירות, צמחים וזרעים', url: 'https://www.gov.il/he/pages/import_licenses_plants_and_plant_products' }
        ],
        body: `חל איסור מוחלט על הכנסת פירות, צמחים, זרעים, חלקי צמחים, פקעות וכיו"ב ללא היתר ייבוא ותעודת בריאות ממשרד החקלאות.
            <ul>
                <li>מטרת האיסור: מניעת חדירת מזיקים ומחלות לצמחייה בישראל.</li>
                <li>ניתן להתעדכן בהנחיות ובהגבלות באתר משרד החקלאות.</li>
            </ul>`
    },
    'meatDairyFormula': {
        icon: '🥩',
        title: 'מוצרי בשר, חלב ומזון לתינוקות',
        body: `חל איסור לייבא ביבוא אישי מזון המכיל בשר (למעט שימורים המכילים בשר), מזון המכיל חלב (למעט גבינות קשות, מוצרי חלב משומרים, אבקות חלב, ממתקים ומשקאות המכילים חלב), וכן תרכובות מזון לתינוקות ולפעוטות.`
    },
    'incitementAndPorn': {
        icon: '🚫',
        title: 'חומרי הסתה ופורנוגרפיה',
        body: `חל איסור מוחלט על הכנסת חומרי הסתה, תועבה ומוצרים פרוצים או מגונים לישראל:
            <ul>
                <li><strong>הסתה וטרור:</strong> טובין שיש בהם כדי להסית לאלימות, לטרור או לגזענות, וכן טובין שיש בהם גילוי של הזדהות עם ארגון טרור או אהדה כלפיו.</li>
                <li><strong>מוצרים פרוצים או מגונים (תועבה):</strong> דברי דפוס, ספרים, תמונות, סרטים, מדיה מוקלטת או משחקים בעלי אופי פורנוגרפי בוטה.</li>
                <li><strong>חומרים המערבים קטינים:</strong> איסור מוחלט וגורף על הכנסת כל חומר תועבה המערב דמות קטין (בכל אמצעי, לרבות דיגיטלי).</li>
            </ul>`
    },
    'counterfeitCoins': {
        icon: '🪙',
        title: 'מטבעות כוזבים',
        body: `חל איסור מוחלט על הכנסת מטבעות כוזבים לישראל:
            <ul>
                <li><strong>זיופים וחיקויים:</strong> זיופים וחיקויים של מטבעות, שטרות ומסמכים (לרבות טופסי חשבון מכר, מסמכי העדפה או תעודות מקור).</li>
            </ul>`
    },
    // --- Conditional Items Modal Data ---
    'drones': {
        icon: '🚁',
        title: 'רחפנים וציוד טיסה',
        links: [
            { label: '🌐 משרד התקשורת - יבוא אישי של ציוד אלחוטי ורחפנים', url: 'https://www.gov.il/he/service/approval_of_wireless_equipment_imported' }
        ],
        body: `להלן קישור למשרד התקשורת לבירור המידע וההגבלות.`
    },
    'autoParts': {
        icon: '⚙️',
        title: 'חלקי חילוף לרכב',
        links: [
            { label: '🌐 משרד התחבורה - יבוא כלי רכב ומוצרי תעבורה', url: 'https://www.gov.il/he/pages/forms_import_vehicles_and_transport_products' }
        ],
        body: `להלן קישור למשרד התחבורה לבירור המידע וההגבלות.`
    },
    'helmets': {
        icon: '🪖',
        title: 'קסדות מגן',
        links: [
            { label: '🌐 משרד הכלכלה - יבוא אישי', url: 'https://apps.economy.gov.il/Apps/PersonalImport/' },
            { label: '🌐 מכון התקנים הישראלי - יבואנים ותקנים', url: 'https://www.sii.org.il/he/importers/' }
        ],
        body: `להלן קישור למשרד הכלכלה ומכון התקנים לבירור המידע וההגבלות.`
    },
    'wireless': {
        icon: '📶',
        title: 'ציוד אלחוטי ותקשורת',
        links: [
            { label: '🌐 משרד התקשורת - יבוא אישי של ציוד אלחוטי', url: 'https://www.gov.il/he/service/approval_of_wireless_equipment_imported' }
        ],
        body: `להלן קישור למשרד התקשורת לבירור המידע וההגבלות.`
    },
    'electricVehicles': {
        icon: '🛴',
        title: 'קורקינטים ואופניים חשמליים',
        links: [
            { label: '🌐 משרד התחבורה - תקנות גלגינוע ואופניים חשמליים', url: 'https://www.gov.il/he/pages/regulations_scooter' },
            { label: '🌐 משרד הכלכלה - יבוא אישי של קורקינט חשמלי', url: 'https://apps.economy.gov.il/Apps/PersonalImport/Product/Index/534' },
            { label: '🌐 מכון התקנים הישראלי - יבואנים ותקנים', url: 'https://www.sii.org.il/he/importers/' }
        ],
        body: `להלן קישור למשרד התחבורה, משרד הכלכלה ומכון התקנים לבירור המידע וההגבלות.`
    }
};

// --- Legal Overlay Acceptance ---
function acceptLegalTerms() {
    const overlay = document.getElementById('legalOverlay');
    const body = document.body;
    const runwayScene = document.querySelector('.runway-scene');

    if (overlay) overlay.style.opacity = '0';
    
    setTimeout(() => {
        if (overlay) overlay.remove();
        body.classList.remove('blur-mode');
        
        // Start the airplane animation
        if (runwayScene) {
            runwayScene.classList.add('animate-now');
        }
    }, 500);
}

const modal = document.getElementById('infoModal');

function openModal(type) {
    const data = modalData[type];
    if (!data) return;

    document.getElementById('modalIcon').innerHTML = data.icon;
    document.getElementById('modalTitle').innerText = data.title;
    document.getElementById('modalBody').innerHTML = data.body;

    const footerNote = document.getElementById('modalFooterNote');

    // Item Groups for Footer Logic
    const prohibitedIds = ['weapons', 'dangerousDrugs', 'plants', 'meatDairyFormula', 'incitementAndPorn', 'counterfeitCoins'];
    const conditionalIds = ['drones', 'autoParts', 'helmets', 'wireless', 'electricVehicles'];

    if (prohibitedIds.includes(type)) {
        footerNote.innerHTML = '🚫 <strong>פריט זה אסור ליבוא!</strong> אי ציות עלול לגרור החרמה וענישה אזרחית / פלילית.';
        footerNote.style.color = '#C53030';
        footerNote.style.background = '#FFF5F5';
        footerNote.style.border = '1px solid #FC8181';
    } else if (conditionalIds.includes(type)) {
        footerNote.innerHTML = '⚠️ <strong>מותנה באישור!</strong> שחרור הפריט דורש אישור מגורם מוסמך.';
        footerNote.style.color = '#B7791F';
        footerNote.style.background = '#FFFFF0';
        footerNote.style.border = '1px solid #F6E05E';
    } else {
        footerNote.innerHTML = '⚠️ הבאתם יותר מהמותר? חובה מסלול אדום! 🔴';
        footerNote.style.color = '#C53030';
        footerNote.style.background = '#FFF5F5';
        footerNote.style.border = '1px dashed #FC8181';
    }

    const links = data.links || (data.link ? [{ label: '🌐 למידע והוצאת אישור - אתר הממשלה', url: data.link }] : []);
    if (links.length > 0) {
        const linksHtml = links
            .map(item => `<a href="${item.url}" target="_blank" rel="noopener noreferrer" class="modal-link-btn">${item.label}</a>`)
            .join('');
        footerNote.innerHTML += `<div class="modal-links-group">${linksHtml}</div>`;
    }

    modal.classList.add('active');
}

function closeModalBtn() {
    modal.classList.remove('active');
}

function closeModal(e) {
    // Close if click is exactly on the overlay (outside the content window)
    if (e.target === modal) {
        modal.classList.remove('active');
    }
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
        closeModalBtn();
    }
});

// --- Multi-View Logic ---
let currentViewMode = 'exempt';
const modes = ['exempt', 'conditional', 'prohibited'];

function cycleViewMode() {
    let nextIndex = (modes.indexOf(currentViewMode) + 1) % modes.length;
    setViewMode(modes[nextIndex]);
}

function setViewMode(mode) {
    currentViewMode = mode;
    const grid = document.getElementById('quotasGrid');
    const cycleBtn = document.getElementById('cycleViewBtn');
    const sectionTitle = document.getElementById('sectionTitle');

    // Update Grid Classes for 3D flip
    if (grid) {
        grid.className = 'grid-quotas view-' + mode;
    }

    // Update Cycle Button
    if (cycleBtn) {
        cycleBtn.classList.remove('pulse'); // Stop pulsing once clicked
        cycleBtn.className = 'cycle-view-btn btn-' + mode;
        
        let modeLabel = "";
        let nextMode = "";
        if (mode === 'exempt') {
            modeLabel = "פריטים פטורים";
            nextMode = "יבוא מותנה";
            cycleBtn.innerText = "🟢 " + modeLabel;
        } else if (mode === 'conditional') {
            modeLabel = "יבוא מותנה";
            nextMode = "פריטים אסורים";
            cycleBtn.innerText = "⚠️ " + modeLabel;
        } else if (mode === 'prohibited') {
            modeLabel = "פריטים אסורים";
            nextMode = "פריטים פטורים";
            cycleBtn.innerText = "🔴 " + modeLabel;
        }
        
        cycleBtn.setAttribute('aria-label', `מצב נוכחי: ${modeLabel}. לחץ למעבר למצב ${nextMode}.`);
    }

    // Update Titles
    if (sectionTitle) {
        if (mode === 'exempt') sectionTitle.innerText = "✨ כמויות פטורות ממס";
        else if (mode === 'conditional') sectionTitle.innerText = "⚠️ יבוא מותנה באישור";
        else if (mode === 'prohibited') sectionTitle.innerText = "🚫 פריטים אסורים / מוגבלים ביבוא";
    }
}

function handleBoxClick(type) {
    if (currentViewMode === 'prohibited') {
        const prohibitedMap = {
            'alcohol': 'weapons', 'tobacco': 'dangerousDrugs',
            'perfume': 'plants', 'food': 'meatDairyFormula', 'clothes': 'incitementAndPorn',
            'exemption200': 'counterfeitCoins'
        };
        openModal(prohibitedMap[type] || type);
    } else if (currentViewMode === 'conditional') {
        const conditionalMap = {
            'alcohol': 'drones', 'tobacco': 'autoParts',
            'perfume': 'helmets', 'food': 'wireless', 'clothes': 'electricVehicles'
        };
        if (!conditionalMap[type]) return;
        openModal(conditionalMap[type]);
    } else {
        openModal(type);
    }
}

function handleBoxKeydown(event, type) {
    if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        handleBoxClick(type);
    }
}

// --- Bot Hint Cycle ---
const botHints = [
    "לחצו על הכפתור למעלה למידע על איסורי יבוא! 🔄",
    "צריכים עזרה? שאלו אותי! 🤖",
    "ידעתם שיש פטור של עד $200 לנוסע? 💰",
    "אלכוהול וטבק? בדקו את הכמויות המותרות! 🍷"
];
let currentHintIndex = 0;

// --- Bot Jumping & Hint Logic ---
const botBtn = document.getElementById('botBtn');
const botHintBubble = document.getElementById('botHintBubble');

setInterval(() => {
    if (botBtn && window.getComputedStyle(botBtn).display !== 'none') {
        // Jump animation
        botBtn.classList.add('jump');
        setTimeout(() => { botBtn.classList.remove('jump'); }, 600);

        // Update Hint Text
        if (botHintBubble) {
            currentHintIndex = (currentHintIndex + 1) % botHints.length;
            botHintBubble.innerHTML = botHints[currentHintIndex] + '<div class="bot-bubble-tail"></div>';
        }

        // Show bubble
        botBtn.classList.add('show-bubble');
        setTimeout(() => { botBtn.classList.remove('show-bubble'); }, 8000);
    }
}, 15000);


// --- Bot Logic ---
const chatWindow = document.getElementById('chatWindow');
const chatBody = document.getElementById('chatBody');
const chatInput = document.getElementById('chatInput');
const botBadge = document.getElementById('botBadge');

function initializeDisclaimer() {
    if (sessionStorage.getItem('botDisclaimerAccepted') === 'true') {
        document.getElementById('chatDisclaimer').style.display = 'none';
        document.getElementById('chatInitialGreeting').style.display = 'block';
        document.getElementById('chatInputArea').style.opacity = '1';
        document.getElementById('chatInputArea').style.pointerEvents = 'auto';
    }
}

function acceptDisclaimer() {
    sessionStorage.setItem('botDisclaimerAccepted', 'true');
    initializeDisclaimer();
}

// Run on load
initializeDisclaimer();

function toggleChat() {
    chatWindow.classList.toggle('active');
    botBadge.style.display = 'none'; // hide notification badge when opened
}

function handleEnter(e) {
    if (e.key === 'Enter') {
        sendUserMsg();
    }
}

function addMessage(text, sender) {
    const msg = document.createElement('div');
    msg.className = 'msg ' + sender;
    msg.innerHTML = text;
    chatBody.appendChild(msg);
    chatBody.scrollTop = chatBody.scrollHeight;
}

function handleQuickReply(text) {
    addMessage(text, 'user');

    // Hide quick replies after selection
    const quickReplies = document.querySelector('.quick-replies');
    if (quickReplies) quickReplies.style.display = 'none';

    showTypingIndicator();
    setTimeout(() => {
        hideTypingIndicator();
        processBotResponse(text);
    }, 1200);
}

function sendUserMsg() {
    const text = chatInput.value.trim();
    if (text) {
        addMessage(text, 'user');
        chatInput.value = '';

        // Show typing indicator
        showTypingIndicator();

        // Delay response for realism
        const delay = Math.min(1000 + text.length * 20, 3000);
        setTimeout(() => {
            hideTypingIndicator();
            processBotResponse(text);
        }, delay);
    }
}

function showTypingIndicator() {
    const typing = document.createElement('div');
    typing.className = 'typing';
    typing.id = 'typingIndicator';
    typing.innerHTML = '<span></span><span></span><span></span>';
    chatBody.appendChild(typing);
    chatBody.scrollTop = chatBody.scrollHeight;
}

function hideTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) indicator.remove();
}

// --- Food and Agriculture Dictionaries ---
const foodDictionaries = {
    prohibited: {
        keywords: /בשר|עוף|חלב|גבינ|ביצ|סטייק|נקניק|חמאה|יוגורט|דג|פירות ים|סלמי|פסטרמה/,
        message: "🥩🥛 <strong>בשר, חלב ומוצרים מהחי:</strong> חל איסור מוחלט להכניס מוצרי בשר ומוצרי חלב מחו\"ל. <br>⚠️ <strong>חשוב לדעת:</strong> גם מוצרים הארוזים ב<strong>ואקום</strong> אינם מותרים לכניסה ללא היתר מיוחד ומשרד החקלאות עלול להחרים אותם."
    },
    fresh: {
        keywords: /פירות|ירקות|תפוח|בננה|עגבני|מלפפון|לימון|תפוז|אפרסק|אגס|ענבים|פרי|צמח|פרחים/,
        message: "🍏🍅 <strong>תוצרת חקלאית טרייה:</strong> חל איסור מוחלט על הכנסת פירות וירקות טריים לישראל (כדי למנוע הכנסת מזיקים). פריטים אלו יוחרמו בכניסה."
    },
    dry: {
        keywords: /שוקולד|חטיף|ממתק|פסטה|אגוז|קשיו|שקדים|פיצוח|ביגלה|במבה|קפה|תה|שימורים|שמן|דבש|סוכר|עוגיות|חלווה|בורגול|אורז/,
        limitMsg: "📦 <strong>מזון יבש ומעובד:</strong> מותר להביא עד 3 ק\"ג סך הכל, ועד 1 ק\"ג לכל סוג מזון בודד."
    },
    spices: {
        keywords: /תבלין|פלפל|זעתר|פפריקה|כמון|מלח|כורכום|קינמון|חוואיג|סומק/,
        limitMsg: "🌶️ <strong>תבלינים:</strong> מותר להביא עד 1 ק\"ג תבלינים במצטבר."
    }
};

function processBotResponse(text) {
    const query = text.toLowerCase();
    let response = '';

    // --- Core Logic State ---
    let isCustomQuery = false;
    let warnings = [];
    let needsRedPath = false;

    // --- Core Keywords for broad detection ---
    const productKeywords = /חולצ|מכנס|נעל|בגד|פריט|בקבוק|ליטר|יין|אלכוהול|ודקה|וויסקי|ערק|בירה|בושם|בשמים|מ"ל|פאקט|סיגרי|טבק|vape|שואב|דייסון|dyson|מחשב|לפטופ|טלפון|סמארטפון|אייפון|iphone|טאבלט|אייפד|ipad|קונסול|פלייסטיישן|xbox|טלוויזיה|שעון|תיק|אוזניות|מצלמה|בשר|חלב|גבינ|פירות|ירקות|מזון|שוקולד|תבלין|חטיף|ממתק|פיצוח|ואקום|vacuum/;

    if (productKeywords.test(query) || query.includes('כמה') || query.includes('מחיר') || query.includes('עולה') || query.includes('מותר')) {
        isCustomQuery = true;
    }

    // --- IDENTIFY CONTEXT: People ---
    const peopleMatch = query.match(/(\d+)\s*(אנשים|נוסעים|חברים|בני משפחה)|אנחנו\s*(\d+)/);
    let numPeople = 1;
    if (peopleMatch) {
        numPeople = parseInt(peopleMatch[1] || peopleMatch[3]);
        if (isNaN(numPeople)) numPeople = 1;
    } else if (query.includes('אנחנו') || query.includes('קנינו') || query.includes('הבאנו')) {
        numPeople = 2; // Assume at least a couple if they use plural "We"
    }

    // --- CALCULATION: Cigarettes / Tobacco ---
    const cigarettesKeywords = /פאקט|סיגרי|טבק|קופסא/;
    if (cigarettesKeywords.test(query)) {
        const cigarettesMatch = query.match(/(\d+)/);
        let cartons = 0;
        if (query.includes('פאקט')) {
            cartons = cigarettesMatch ? parseInt(cigarettesMatch[1]) : 1;
        } else if (query.includes('סיגרי')) {
            const count = cigarettesMatch ? parseInt(cigarettesMatch[1]) : 200;
            cartons = count / 200;
        }

        if (numPeople > 1) {
            warnings.push(`🚬 <strong>סיגריות וטבק:</strong> הפטור הוא <strong>אישי בלבד</strong> (פאקט 1 או 250 גרם טבק לנוסע מעל גיל 18). לא ניתן לאחד פטורים. אם אתה נושא ${cartons > 0 ? cartons + ' פאקטים' : 'כמות חריגה'} עבור כל הקבוצה, עליך לעבור במסלול האדום ולהצהיר.`);
            if (cartons > 1) needsRedPath = true;
        } else {
            if (cartons > 1) {
                const extra = Math.ceil(cartons - 1);
                const taxEstimate = extra * 350;
                warnings.push(`🚬 <strong>סיגריות:</strong> מותר פאקט 1 בלבד. חרגת ב-<strong>${extra}</strong> פאקטים. <br><span style="color:#C53030; font-weight:bold;">↳ קנס/מס משוער: כ-₪${taxEstimate}. חובה מסלול אדום!</span>`);
                needsRedPath = true;
            } else if (cartons > 0) {
                warnings.push(`🚬 <strong>סיגריות:</strong> פאקט 1 לנוסע נמצא בתוך הפטור.`);
            }
        }
    }

    // --- CALCULATION: Alcohol / Perfume / Bottles ---
    const bottleKeywords = /בקבוק|ליטר|יין|אלכוהול|ודקה|וויסקי|ערק|בירה|בושם|בשמים|מ"ל/;
    const quantityMatch = query.match(/(\d+)/); // Find any number near bottle context

    if (bottleKeywords.test(query)) {
        isCustomQuery = true;
        const amount = quantityMatch ? parseInt(quantityMatch[1]) : 0;
        let adviceChunks = [];

        // Breakdown categories
        const isWineQuery = /יין|בירה/.test(query);
        const isSpiritsQuery = /אלכוהול|ודקה|וויסקי|ערק|חריף/.test(query);
        const isPerfumeQuery = /בושם|בשמים|מ"ל/.test(query);
        const isGenericBottle = !isWineQuery && !isSpiritsQuery && !isPerfumeQuery;

        // Alcohol Breakdown
        if (isWineQuery || isSpiritsQuery || isGenericBottle) {
            let alc = `🍷 <strong>במידה ומדובר באלכוהול:</strong><br>`;
            alc += `• <strong>יין/בירה:</strong> עד 2 ליטר לנוסע בודד (מעל גיל 18).<br>`;
            alc += `• <strong>משקה חריף (וויסקי וכד'):</strong> עד 1 ליטר לנוסע בודד.`;
            if (numPeople > 1) {
                alc += `<br>⚠️ <strong>לתשומת לבכם (${numPeople} אנשים):</strong> הפטור הוא אישי. <strong>חל איסור על איחוד פטורים.</strong> כל מוצר שחורג מהסכום האישי מצריך הגעה למכס במסלול האדום.`;
            }
            adviceChunks.push(alc);

            // Red path logic for alcohol
            const limit = isWineQuery && !isSpiritsQuery ? 2 : 1;
            if (amount > limit) needsRedPath = true;
        }

        // Perfume Breakdown
        if (isPerfumeQuery || isGenericBottle) {
            let perf = `✨ <strong>במידה ומדובר בבשמים:</strong><br>`;
            perf += `• הפטור הוא עד <strong>250 מ"ל</strong> (רבע ליטר) לנוסע בודד בתוך המזוודה.`;
            if (numPeople > 1) {
                perf += `<br>⚠️ לא ניתן לצרף פטורים עבור בקבוק אחד גדול.`;
            }
            adviceChunks.push(perf);
            if (isPerfumeQuery && amount > 250) needsRedPath = true;
        }

        if (amount > 0) {
            warnings.push(`🧴 <strong>ניתוח עבור ${amount} יחידות:</strong><br><br>` + adviceChunks.join('<br><br>'));
        } else {
            warnings.push(`🧴 <strong>מידע על מכסות בקבוקים:</strong><br><br>` + adviceChunks.join('<br><br>'));
        }
    }

    // --- CALCULATION: General Items & Prices ---
    const priceMatch = query.match(/(\d+(?:\.\d+)?)\s*(דולר|\$|יורו|€|שקל|ש"ח|₪)/) || query.match(/ב[-\s]?(\d+(?:\.\d+)?)/);

    // Identify common items
    let item = 'המוצר';
    if (query.includes('שואב') || query.includes('דייסון') || query.includes('dyson')) item = 'שואב אבק (דייסון וכד\')';
    else if (query.includes('מחשב') || query.includes('לפטופ')) item = 'מחשב נייד';
    else if (query.includes('טלפון') || query.includes('סמארטפון') || query.includes('אייפון') || query.includes('iphone')) item = 'סמארטפון';
    else if (query.includes('טאבלט') || query.includes('אייפד') || query.includes('ipad')) item = 'טאבלט/אייפד';
    else if (query.includes('פלייסטיישן') || query.includes('playstation') || query.includes('ps5') || query.includes('אקסבוקס') || query.includes('xbox') || query.includes('סוויץ') || query.includes('switch')) item = 'קונסולת משחקים';
    else if (query.includes('טלוויזיה')) item = 'טלוויזיה';
    else if (query.includes('שעון')) item = 'שעון';
    else if (query.includes('תיק')) item = 'תיק';

    if (priceMatch || item !== 'המוצר') {
        isCustomQuery = true;
        let originalPrice = priceMatch ? parseFloat(priceMatch[1]) : 0;
        let priceUSD = originalPrice;

        // Simple currency conversion logic
        if (priceMatch) {
            const cur = priceMatch[2];
            if (cur === '€' || query.includes('יורו')) priceUSD = originalPrice * 1.1;
            else if (cur === '₪' || query.includes('שקל')) priceUSD = originalPrice / 3.7;
        }

        // Logic based on item type and price
        const isVatOnly = ['מחשב נייד', 'סמארטפון', 'טאבלט/אייפד'].includes(item);
        const isHighTax = ['טלוויזיה', 'שעון', 'קונסולת משחקים'].includes(item);

        if (priceUSD > 200) {
            needsRedPath = true;
            let taxPercent = isVatOnly ? 18 : (isHighTax ? 31 : 18);
            let taxILS = Math.round(priceUSD * 3.7 * (taxPercent / 100));

            let itemAdvice = `📦 <strong>${item}:</strong> מחיר של $${Math.round(priceUSD)} חורג מפטור ה-200$. `;
            if (isVatOnly) {
                itemAdvice += `מכיוון שמדובר במוצר מחשוב/תקשורת, תשלם <strong>מע"מ בלבד (18%)</strong>.`;
            } else {
                itemAdvice += `תצטרך לשלם מיסים (מע"מ + מכס/מס קנייה במידת הצורך) על <strong>כל ערך המוצר</strong>.`;
            }
            itemAdvice += `<br><span style="color:#C53030; font-weight:bold;">↳ מס משוער לתשלום: כ-${taxILS} ש"ח. חובה מסלול אדום!</span>`;
            warnings.push(itemAdvice);
        } else if (originalPrice > 0) {
            warnings.push(`✅ <strong>${item}:</strong> במחיר שציינת ($${Math.round(priceUSD)}), המוצר נכלל בפטור האישי שלך.`);
        }
    }

    // --- CALCULATION: Clothing Quantities ---
    const clothesKeywords = /חולצ|מכנס|נעל|בגד|פריט/;
    if (clothesKeywords.test(query)) {
        const clothesMatch = query.match(/(\d+)/);
        if (clothesMatch) {
            const count = parseInt(clothesMatch[1]);
            if (count > 10) {
                warnings.push(`👕 <strong>כמות פריטים:</strong> הבאת ${count} יחידות. המכס בודק האם הכמות סבירה לשימוש אישי. מעל 12-15 יחידות זהות עלול לעורר חשד לייבוא מסחרי. אם אלו פריטים זהים באריזה, חובה להצהיר.`);
                if (count > 20) needsRedPath = true;
            } else {
                warnings.push(`👕 <strong>כמות פריטים:</strong> ${count} יחידות נחשבות לכמות סבירה לשימוש אישי שנמצאת בפטור.`);
            }
        } else {
            // General "How many" question
            warnings.push(`👕 <strong>כמות בגדים ונעליים:</strong> אין מספר מוחלט בחוק, אך הכלל הוא <strong>"כמות סבירה לשימוש אישי"</strong>. <br>💡 <strong>טיפ:</strong> הבאת מעל 10-12 פריטים זהים (למשל 12 חולצות מאותו סוג) עלולה להיחשב כייבוא מסחרי ולחייב תשלום מס ומעבר במסלול האדום להצהרה.`);
        }
    }

    // --- CALCULATION: Food & Agriculture ---
    const foodKeywords = /מזון|אוכל|בשר|חלב|גבינ|פירות|ירקות|תבלין|שוקולד|חטיף|ממתק|ואקום|קילו|ק"ג/;
    if (foodKeywords.test(query)) {
        isCustomQuery = true;
        let foodAdvice = [];
        const weightMatch = query.match(/(\d+)/);
        const weight = weightMatch ? parseInt(weightMatch[1]) : 0;

        // Prohibited Items Check
        if (foodDictionaries.prohibited.keywords.test(query)) {
            foodAdvice.push(foodDictionaries.prohibited.message);
            needsRedPath = true;
        }

        // Fresh Produce Check
        if (foodDictionaries.fresh.keywords.test(query)) {
            foodAdvice.push(foodDictionaries.fresh.message);
            needsRedPath = true;
        }

        // Dry Food and Spices Check
        if (foodDictionaries.dry.keywords.test(query) || query.includes('מזון') || query.includes('אוכל')) {
            let msg = foodDictionaries.dry.limitMsg;
            if (weight > 1) {
                msg += `<br>⚠️ <strong>שים לב:</strong> ציינת ${weight} ק"ג. החריגה מ-1 ק"ג לסוג בודד מחייבת הגעה למסלול האדום להצהרה ותשלום מס.`;
                needsRedPath = true;
            }
            foodAdvice.push(msg);
        }

        if (foodDictionaries.spices.keywords.test(query)) {
            let msg = foodDictionaries.spices.limitMsg;
            if (weight > 1) {
                msg += `<br>⚠️ <strong>שים לב:</strong> ציינת ${weight} ק"ג תבלינים. המכסה היא 1 ק"ג בלבד. החריגה מחייבת הגעה למסלול האדום.`;
                needsRedPath = true;
            }
            foodAdvice.push(msg);
        }

        if (foodAdvice.length > 0) {
            warnings.push(`🍎 <strong>ניתוח מוצרי מזון וחקלאות:</strong><br><br>` + foodAdvice.join('<br><br>'));
        }
    }

    // --- FINAL RESPONSE ASSEMBLY ---
    if (isCustomQuery && warnings.length > 0) {
        let groupWarning = '';
        if (numPeople > 1) {
            groupWarning = `👨‍👩‍👧‍👦 <strong>לתשומת לבכם (קבוצה של ${numPeople}):</strong> הפטור ממכס הוא <strong>אישי בלבד ($200 לנוסע)</strong>. <br>⚠️ <strong>חשוב מאוד:</strong> לא ניתן לאחד או "לחבר" פטורים של מספר אנשים כדי לקבל פטור על מוצר אחד שערכו מעל $200. כל מוצר שחורג מהסכום האישי מחייב הגעה למסלול האדום.<br><br>`;
        }

        response = `<strong>🧮 ניתוח המצב:</strong><br><br>` + groupWarning + warnings.join('<br><br>');

        if (needsRedPath) {
            response += `<br><br>🚨 <strong>החלטה:</strong> החריגה שצוינה מחייבת מעבר ב<strong>מסלול האדום 🔴</strong>. אי דיווח על מוצר שערכו מעל $200 (גם אם הבאתם אותו יחד) עלול לגרור קנסות כבדים והחרמה.`;
        } else {
            response += `<br><br>🟢 <strong>החלטה:</strong> על פי הנתונים, נראה שכל פריט בנפרד נמצא בטווח הפטור האישי. ניתן לעבור ב<strong>מסלול הירוק</strong>. שמרו קבלות לביקורת.`;
        }
    } else {
        // Simple Small Talk & FAQ Extensions
        if (query.includes('היי') || query.includes('שלום')) {
            response = 'שלום! 👋 אני עוזר המכס הווירטואלי שלך. תוכל לשאול אותי שאלות כמו: "קניתי אייפון ב-900 דולר" או "כמה אלכוהול מותר ל-3 אנשים?". מה תרצה לבדוק?';
        } else if (query.includes('מזומן') || query.includes('כסף') || query.includes('שקל') || query.includes('דולר')) {
            response = '💰 <strong>דיווח על מזומנים:</strong> חובה לדווח על הכנסת כספים בסכום של <strong>50,000 ₪ ומעלה</strong>. <br>⚠️ במעברים יבשתיים חובת הדיווח היא מעל <strong>12,000 ₪</strong> (למעט מעבר אלנבי).';
        } else if (query.includes('משפחה') || query.includes('ביחד') || query.includes('לאחד')) {
            response = '💡 <strong>איחוד פטורים:</strong> חשוב לדעת - <strong>לא ניתן לאחד פטורים!</strong> אם זוג קונה טלוויזיה ב-300 דולר, הם לא יכולים "לחבר" את ה-200 של כל אחד. הם ישלמו מס על כל ה-300 דולר. הפטור של 200$ תקף רק למוצרים שערכם הבודד פחות מ-200$.';
        } else if (query.includes('תודה')) {
            response = 'בשמחה רבה! ברוכים השבים ארצה. ✈️ אם יש עוד משהו, אני כאן.';
        } else {
            response = 'אני מבין... כדי שאוכל לתת תשובה מדויקת, כדאי לציין מה קנית ובאיזה מחיר (למשל: "קניתי דייסון ב-400 יורו"). תוכל גם לעיין ב<a href=\"https://www.gov.il/BlobFolder/guide/customs-guide-for-returning-traveler/he/Guides_customs_Guides_customsreturningpassanger_new.pdf\" target=\"_blank\">מדריך הרשמי</a>.';
        }
    }

    addMessage(response, 'bot');
}
