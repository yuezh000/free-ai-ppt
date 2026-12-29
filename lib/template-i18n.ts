import type { Locale } from "@/lib/i18n";
import type { PptTemplate, TemplateCategory } from "@/lib/templates";

export type TemplateCopy = {
  nav: string; business: string; home: string;
  badge: string; title1: string; title2: string; lead: string;
  noSignup: string; editable: string; widescreen: string; freeUse: string;
  newFree: string; libraryTitle: string; libraryLead: string; browseBusiness: string;
  businessBadge: string; businessTitle1: string; businessTitle2: string; businessLead: string; choose: string;
  freeEditable: string; slides: string; preview: string; previewTitle: string; previewLead: string;
  about: string; aboutTitle: string; bestFor: string; details: string; format: string; ratio: string; language: string; fonts: string; license: string; readLicense: string;
  included: string; includedTitle: string; ready: string; readyLead: string; more: string; related: string;
  download: string; customize: string; terms: string; previous: string; next: string; close: string;
};

const en: TemplateCopy = {
  nav: "Templates", business: "Business", home: "Home", badge: "FREE POWERPOINT TEMPLATES", title1: "Start with a strong story.", title2: "Make it yours.", lead: "Download genuinely editable presentation templates, built for real business conversations—not just attractive thumbnails.",
  noSignup: "No sign-up", editable: "Editable PPTX", widescreen: "16:9 widescreen", freeUse: "Free to use", newFree: "NEW & FREE", libraryTitle: "Professional templates for your next presentation", libraryLead: "Every deck includes eight purposeful layouts, editable native PowerPoint elements, and clear placeholder content.", browseBusiness: "Browse business templates",
  businessBadge: "BUSINESS TEMPLATES", businessTitle1: "Free business", businessTitle2: "PowerPoint templates", businessLead: "Editable presentation structures for planning, pitching, selling, and introducing your company with clarity.", choose: "Choose a business presentation template",
  freeEditable: "FREE · EDITABLE · 16:9", slides: "8 slides · PPTX", preview: "Preview template", previewTitle: "Eight layouts included", previewLead: "Click any slide to inspect it at a larger size.", about: "ABOUT THIS TEMPLATE", aboutTitle: "A practical structure you can make your own", bestFor: "Best for", details: "Template details", format: "Format", ratio: "Ratio", language: "Language", fonts: "Fonts", license: "License", readLicense: "Read template license", included: "WHAT'S INCLUDED", includedTitle: "A complete eight-slide story", ready: "Ready to build your presentation?", readyLead: "Download the editable file now, or use AI to adapt the structure to your content.", more: "MORE FREE TEMPLATES", related: "Related business presentation templates", download: "Download free PPTX", customize: "Customize with AI", terms: "No sign-up · Editable slides · Free personal & commercial use", previous: "Previous", next: "Next", close: "Close preview",
};

const copies: Record<Locale, TemplateCopy> = {
  en,
  "zh-CN": { ...en, nav:"模板",business:"商务",home:"首页",badge:"免费 POWERPOINT 模板",title1:"从清晰的故事开始。",title2:"打造你的专属演示。",lead:"免费下载真正可编辑的演示模板，专为真实商务沟通设计，而不只是好看的缩略图。",noSignup:"无需注册",editable:"可编辑 PPTX",widescreen:"16:9 宽屏",freeUse:"免费使用",newFree:"全新 · 免费",libraryTitle:"为下一次演示选择专业模板",libraryLead:"每套模板包含 8 个实用版式、可编辑的 PowerPoint 原生元素和清晰的占位内容。",browseBusiness:"浏览商务模板",businessBadge:"商务模板",businessTitle1:"免费商务",businessTitle2:"PowerPoint 模板",businessLead:"适用于商业规划、路演、销售和公司介绍的可编辑演示结构。",choose:"选择商务演示模板",freeEditable:"免费 · 可编辑 · 16:9",slides:"8 页 · PPTX",preview:"预览模板",previewTitle:"包含 8 个版式",previewLead:"点击任意幻灯片查看大图。",about:"关于此模板",aboutTitle:"实用结构，自由定制",bestFor:"适用场景",details:"模板详情",format:"格式",ratio:"比例",language:"语言",fonts:"字体",license:"许可",readLicense:"查看模板许可",included:"包含内容",includedTitle:"完整的 8 页叙事结构",ready:"准备制作演示了吗？",readyLead:"立即下载可编辑文件，或使用 AI 根据你的内容调整结构。",more:"更多免费模板",related:"相关商务演示模板",download:"免费下载 PPTX",customize:"使用 AI 定制",terms:"无需注册 · 幻灯片可编辑 · 个人和商业用途免费",previous:"上一页",next:"下一页",close:"关闭预览" },
  "zh-TW": { ...en, nav:"範本",business:"商務",home:"首頁",badge:"免費 POWERPOINT 範本",title1:"從清晰的故事開始。",title2:"打造你的專屬簡報。",lead:"免費下載真正可編輯的簡報範本，專為真實商務溝通設計。",noSignup:"無需註冊",editable:"可編輯 PPTX",widescreen:"16:9 寬螢幕",freeUse:"免費使用",newFree:"全新 · 免費",libraryTitle:"為下一次簡報選擇專業範本",libraryLead:"每套範本包含 8 個實用版面、可編輯元素和清晰的預留內容。",browseBusiness:"瀏覽商務範本",businessBadge:"商務範本",businessTitle1:"免費商務",businessTitle2:"PowerPoint 範本",businessLead:"適用於商業規劃、提案、銷售和公司介紹的可編輯簡報結構。",choose:"選擇商務簡報範本",freeEditable:"免費 · 可編輯 · 16:9",slides:"8 頁 · PPTX",preview:"預覽範本",previewTitle:"包含 8 個版面",previewLead:"點擊任一投影片查看大圖。",about:"關於此範本",aboutTitle:"實用結構，自由調整",bestFor:"適用情境",details:"範本詳情",format:"格式",ratio:"比例",language:"語言",fonts:"字型",license:"授權",readLicense:"查看範本授權",included:"包含內容",includedTitle:"完整的 8 頁敘事結構",ready:"準備製作簡報了嗎？",readyLead:"立即下載可編輯檔案，或使用 AI 調整內容。",more:"更多免費範本",related:"相關商務簡報範本",download:"免費下載 PPTX",customize:"使用 AI 自訂",terms:"無需註冊 · 投影片可編輯 · 個人與商業用途免費",previous:"上一頁",next:"下一頁",close:"關閉預覽" },
  ja: { ...en, nav:"テンプレート",business:"ビジネス",home:"ホーム",badge:"無料 POWERPOINT テンプレート",title1:"強いストーリーから始めよう。",title2:"自分らしく仕上げよう。",lead:"実際のビジネスに使える、完全編集可能なプレゼンテーションテンプレートを無料でダウンロードできます。",noSignup:"登録不要",editable:"編集可能な PPTX",widescreen:"16:9 ワイド",freeUse:"無料で利用可能",newFree:"新着 · 無料",libraryTitle:"次のプレゼンに使えるプロ向けテンプレート",libraryLead:"各デッキには、8種類の実用的なレイアウトと編集可能なPowerPoint要素が含まれます。",browseBusiness:"ビジネステンプレートを見る",businessBadge:"ビジネステンプレート",businessTitle1:"無料ビジネス",businessTitle2:"PowerPoint テンプレート",businessLead:"企画、ピッチ、営業、会社紹介に使える編集可能な構成です。",choose:"ビジネステンプレートを選ぶ",freeEditable:"無料 · 編集可能 · 16:9",slides:"8枚 · PPTX",preview:"テンプレートを確認",previewTitle:"8種類のレイアウト",previewLead:"スライドをクリックして拡大表示できます。",about:"このテンプレートについて",aboutTitle:"自由に調整できる実用的な構成",bestFor:"おすすめ用途",details:"テンプレート詳細",format:"形式",ratio:"比率",language:"言語",fonts:"フォント",license:"ライセンス",readLicense:"ライセンスを確認",included:"収録内容",includedTitle:"8枚で構成されたストーリー",ready:"プレゼンを作成しますか？",readyLead:"編集可能なファイルをダウンロードするか、AIで内容に合わせて調整できます。",more:"その他の無料テンプレート",related:"関連するビジネステンプレート",download:"無料 PPTX をダウンロード",customize:"AIでカスタマイズ",terms:"登録不要 · 編集可能 · 個人・商用利用無料",previous:"前へ",next:"次へ",close:"プレビューを閉じる" },
  ko: { ...en, nav:"템플릿",business:"비즈니스",home:"홈",badge:"무료 POWERPOINT 템플릿",title1:"탄탄한 이야기로 시작하세요.",title2:"나만의 발표로 완성하세요.",lead:"실제 비즈니스 대화를 위해 설계된 완전 편집 가능한 프레젠테이션 템플릿을 무료로 받으세요.",noSignup:"가입 불필요",editable:"편집 가능한 PPTX",widescreen:"16:9 와이드",freeUse:"무료 사용",newFree:"신규 · 무료",libraryTitle:"다음 발표를 위한 전문 템플릿",libraryLead:"각 자료에는 8개의 실용적인 레이아웃과 편집 가능한 PowerPoint 요소가 포함됩니다.",browseBusiness:"비즈니스 템플릿 보기",businessBadge:"비즈니스 템플릿",businessTitle1:"무료 비즈니스",businessTitle2:"PowerPoint 템플릿",businessLead:"기획, 피칭, 영업 및 회사 소개를 위한 편집 가능한 구조입니다.",choose:"비즈니스 발표 템플릿 선택",freeEditable:"무료 · 편집 가능 · 16:9",slides:"8장 · PPTX",preview:"템플릿 미리보기",previewTitle:"8개 레이아웃 포함",previewLead:"슬라이드를 클릭해 크게 확인하세요.",about:"템플릿 소개",aboutTitle:"자유롭게 수정하는 실용적인 구조",bestFor:"추천 용도",details:"템플릿 정보",format:"형식",ratio:"비율",language:"언어",fonts:"글꼴",license:"라이선스",readLicense:"라이선스 보기",included:"포함 내용",includedTitle:"8장으로 완성되는 이야기",ready:"발표를 만들 준비가 되셨나요?",readyLead:"편집 가능한 파일을 받거나 AI로 내용에 맞게 수정하세요.",more:"더 많은 무료 템플릿",related:"관련 비즈니스 발표 템플릿",download:"무료 PPTX 다운로드",customize:"AI로 맞춤 설정",terms:"가입 불필요 · 편집 가능 · 개인 및 상업용 무료",previous:"이전",next:"다음",close:"미리보기 닫기" },
  fr: { ...en, nav:"Modèles",business:"Entreprise",home:"Accueil",badge:"MODÈLES POWERPOINT GRATUITS",title1:"Commencez par une histoire forte.",title2:"Personnalisez-la.",lead:"Téléchargez des modèles réellement modifiables, conçus pour de vraies présentations professionnelles.",noSignup:"Sans inscription",editable:"PPTX modifiable",widescreen:"Format 16:9",freeUse:"Utilisation gratuite",newFree:"NOUVEAU · GRATUIT",libraryTitle:"Des modèles professionnels pour votre prochaine présentation",libraryLead:"Chaque présentation contient huit mises en page utiles et des éléments PowerPoint modifiables.",browseBusiness:"Voir les modèles professionnels",businessBadge:"MODÈLES PROFESSIONNELS",businessTitle1:"Modèles PowerPoint",businessTitle2:"professionnels gratuits",businessLead:"Des structures modifiables pour planifier, convaincre, vendre et présenter votre entreprise.",choose:"Choisissez un modèle professionnel",freeEditable:"GRATUIT · MODIFIABLE · 16:9",slides:"8 diapositives · PPTX",preview:"Aperçu du modèle",previewTitle:"Huit mises en page incluses",previewLead:"Cliquez sur une diapositive pour l’agrandir.",about:"À PROPOS DU MODÈLE",aboutTitle:"Une structure pratique à personnaliser",bestFor:"Idéal pour",details:"Détails du modèle",format:"Format",ratio:"Ratio",language:"Langue",fonts:"Polices",license:"Licence",readLicense:"Lire la licence",included:"CONTENU INCLUS",includedTitle:"Une histoire complète en huit diapositives",ready:"Prêt à créer votre présentation ?",readyLead:"Téléchargez le fichier ou adaptez sa structure à votre contenu avec l’IA.",more:"AUTRES MODÈLES GRATUITS",related:"Modèles professionnels associés",download:"Télécharger le PPTX gratuit",customize:"Personnaliser avec l’IA",terms:"Sans inscription · Modifiable · Usage personnel et commercial gratuit",previous:"Précédent",next:"Suivant",close:"Fermer l’aperçu" },
  es: { ...en, nav:"Plantillas",business:"Negocios",home:"Inicio",badge:"PLANTILLAS POWERPOINT GRATIS",title1:"Empieza con una historia sólida.",title2:"Hazla tuya.",lead:"Descarga plantillas realmente editables, diseñadas para presentaciones profesionales reales.",noSignup:"Sin registro",editable:"PPTX editable",widescreen:"Pantalla 16:9",freeUse:"Uso gratuito",newFree:"NUEVO · GRATIS",libraryTitle:"Plantillas profesionales para tu próxima presentación",libraryLead:"Cada presentación incluye ocho diseños útiles y elementos nativos editables de PowerPoint.",browseBusiness:"Ver plantillas de negocios",businessBadge:"PLANTILLAS DE NEGOCIOS",businessTitle1:"Plantillas PowerPoint",businessTitle2:"de negocios gratis",businessLead:"Estructuras editables para planificar, presentar, vender y explicar tu empresa.",choose:"Elige una plantilla de negocios",freeEditable:"GRATIS · EDITABLE · 16:9",slides:"8 diapositivas · PPTX",preview:"Ver plantilla",previewTitle:"Ocho diseños incluidos",previewLead:"Haz clic en una diapositiva para ampliarla.",about:"SOBRE ESTA PLANTILLA",aboutTitle:"Una estructura práctica que puedes adaptar",bestFor:"Ideal para",details:"Detalles de la plantilla",format:"Formato",ratio:"Proporción",language:"Idioma",fonts:"Fuentes",license:"Licencia",readLicense:"Leer licencia",included:"QUÉ INCLUYE",includedTitle:"Una historia completa en ocho diapositivas",ready:"¿Listo para crear tu presentación?",readyLead:"Descarga el archivo editable o adapta su estructura con IA.",more:"MÁS PLANTILLAS GRATIS",related:"Plantillas de negocios relacionadas",download:"Descargar PPTX gratis",customize:"Personalizar con IA",terms:"Sin registro · Editable · Uso personal y comercial gratuito",previous:"Anterior",next:"Siguiente",close:"Cerrar vista previa" },
  ru: { ...en, nav:"Шаблоны",business:"Бизнес",home:"Главная",badge:"БЕСПЛАТНЫЕ ШАБЛОНЫ POWERPOINT",title1:"Начните с сильной истории.",title2:"Сделайте её своей.",lead:"Скачивайте редактируемые шаблоны, созданные для реальных деловых презентаций.",noSignup:"Без регистрации",editable:"Редактируемый PPTX",widescreen:"Формат 16:9",freeUse:"Бесплатно",newFree:"НОВОЕ · БЕСПЛАТНО",libraryTitle:"Профессиональные шаблоны для следующей презентации",libraryLead:"Каждый файл содержит восемь практичных макетов и редактируемые элементы PowerPoint.",browseBusiness:"Смотреть бизнес-шаблоны",businessBadge:"БИЗНЕС-ШАБЛОНЫ",businessTitle1:"Бесплатные бизнес-",businessTitle2:"шаблоны PowerPoint",businessLead:"Редактируемые структуры для планирования, питчей, продаж и представления компании.",choose:"Выберите бизнес-шаблон",freeEditable:"БЕСПЛАТНО · 16:9",slides:"8 слайдов · PPTX",preview:"Посмотреть шаблон",previewTitle:"Восемь макетов",previewLead:"Нажмите на слайд, чтобы увеличить его.",about:"О ШАБЛОНЕ",aboutTitle:"Практичная структура для ваших задач",bestFor:"Подходит для",details:"Параметры шаблона",format:"Формат",ratio:"Соотношение",language:"Язык",fonts:"Шрифты",license:"Лицензия",readLicense:"Открыть лицензию",included:"ЧТО ВКЛЮЧЕНО",includedTitle:"Полная история из восьми слайдов",ready:"Готовы создать презентацию?",readyLead:"Скачайте файл или адаптируйте структуру под свой материал с помощью ИИ.",more:"ЕЩЁ БЕСПЛАТНЫЕ ШАБЛОНЫ",related:"Похожие бизнес-шаблоны",download:"Скачать PPTX бесплатно",customize:"Настроить с ИИ",terms:"Без регистрации · Можно редактировать · Бесплатно для личного и коммерческого использования",previous:"Назад",next:"Далее",close:"Закрыть просмотр" },
};

export const templateCopy = (locale: Locale) => copies[locale];

const localizedNames: Partial<Record<Locale, Record<string, [string, string]>>> = {
  "zh-CN": {
    "business-plan-presentation":["免费商业计划 PowerPoint 模板","商业计划"], "startup-pitch-deck":["免费创业融资路演 PPT 模板","创业路演"], "company-profile-presentation":["免费公司介绍 PowerPoint 模板","公司介绍"],
    "marketing-plan-presentation":["免费营销计划 PowerPoint 模板","营销计划"], "project-proposal-presentation":["免费项目提案 PowerPoint 模板","项目提案"], "sales-report-presentation":["免费销售报告 PowerPoint 模板","销售报告"],
    "lesson-plan-presentation":["免费教学课件 PowerPoint 模板","教学课件"], "thesis-defense-presentation":["免费论文答辩 PowerPoint 模板","论文答辩"], "clinical-case-presentation":["免费医疗病例 PowerPoint 模板","医疗病例"],
    "artificial-intelligence-presentation":["免费人工智能 PowerPoint 模板","人工智能"], "creative-portfolio-presentation":["免费创意作品集 PowerPoint 模板","创意作品集"], "product-roadmap-presentation":["免费产品路线图 PowerPoint 模板","产品路线图"],
  },
  "zh-TW": {
    "business-plan-presentation":["免費商業計畫 PowerPoint 範本","商業計畫"], "startup-pitch-deck":["免費新創募資簡報範本","新創簡報"], "company-profile-presentation":["免費公司介紹 PowerPoint 範本","公司介紹"],
    "marketing-plan-presentation":["免費行銷計畫 PowerPoint 範本","行銷計畫"], "project-proposal-presentation":["免費專案提案 PowerPoint 範本","專案提案"], "sales-report-presentation":["免費銷售報告 PowerPoint 範本","銷售報告"],
    "lesson-plan-presentation":["免費教學課件 PowerPoint 範本","教學課件"], "thesis-defense-presentation":["免費論文答辯 PowerPoint 範本","論文答辯"], "clinical-case-presentation":["免費臨床病例 PowerPoint 範本","臨床病例"],
    "artificial-intelligence-presentation":["免費人工智慧 PowerPoint 範本","人工智慧"], "creative-portfolio-presentation":["免費創意作品集 PowerPoint 範本","創意作品集"], "product-roadmap-presentation":["免費產品路線圖 PowerPoint 範本","產品路線圖"],
  },
  ja: {
    "business-plan-presentation":["無料ビジネスプラン PowerPoint テンプレート","ビジネスプラン"], "startup-pitch-deck":["無料スタートアップ向けピッチ資料","スタートアップ・ピッチ"], "company-profile-presentation":["無料会社紹介 PowerPoint テンプレート","会社紹介"],
    "marketing-plan-presentation":["無料マーケティング計画 PowerPoint テンプレート","マーケティング計画"], "project-proposal-presentation":["無料プロジェクト提案 PowerPoint テンプレート","プロジェクト提案"], "sales-report-presentation":["無料営業レポート PowerPoint テンプレート","営業レポート"],
    "lesson-plan-presentation":["無料授業計画 PowerPoint テンプレート","授業計画"], "thesis-defense-presentation":["無料論文審査 PowerPoint テンプレート","論文審査"], "clinical-case-presentation":["無料臨床症例 PowerPoint テンプレート","臨床症例"],
    "artificial-intelligence-presentation":["無料 AI PowerPoint テンプレート","AI・テクノロジー"], "creative-portfolio-presentation":["無料クリエイティブポートフォリオ","ポートフォリオ"], "product-roadmap-presentation":["無料プロダクトロードマップ PowerPoint","製品ロードマップ"],
  },
  ko: {
    "business-plan-presentation":["무료 사업계획서 PowerPoint 템플릿","사업계획서"], "startup-pitch-deck":["무료 스타트업 피치덱 템플릿","스타트업 피치덱"], "company-profile-presentation":["무료 회사소개 PowerPoint 템플릿","회사소개"],
    "marketing-plan-presentation":["무료 마케팅 계획 PowerPoint 템플릿","마케팅 계획"], "project-proposal-presentation":["무료 프로젝트 제안 PowerPoint 템플릿","프로젝트 제안"], "sales-report-presentation":["무료 영업 보고서 PowerPoint 템플릿","영업 보고서"],
    "lesson-plan-presentation":["무료 수업 계획 PowerPoint 템플릿","수업 계획"], "thesis-defense-presentation":["무료 학위 논문 발표 PowerPoint 템플릿","논문 발표"], "clinical-case-presentation":["무료 임상 사례 PowerPoint 템플릿","임상 사례"],
    "artificial-intelligence-presentation":["무료 인공지능 PowerPoint 템플릿","인공지능"], "creative-portfolio-presentation":["무료 크리에이티브 포트폴리오 템플릿","포트폴리오"], "product-roadmap-presentation":["무료 제품 로드맵 PowerPoint 템플릿","제품 로드맵"],
  },
  fr: {
    "business-plan-presentation":["Modèle PowerPoint gratuit de business plan","Business plan"], "startup-pitch-deck":["Modèle gratuit de pitch deck startup","Pitch deck startup"], "company-profile-presentation":["Modèle PowerPoint gratuit de présentation d’entreprise","Présentation d’entreprise"],
    "marketing-plan-presentation":["Modèle PowerPoint gratuit de plan marketing","Plan marketing"], "project-proposal-presentation":["Modèle PowerPoint gratuit de proposition de projet","Proposition de projet"], "sales-report-presentation":["Modèle PowerPoint gratuit de rapport commercial","Rapport commercial"],
    "lesson-plan-presentation":["Modèle PowerPoint gratuit de plan de cours","Plan de cours"], "thesis-defense-presentation":["Modèle PowerPoint gratuit de soutenance","Soutenance de thèse"], "clinical-case-presentation":["Modèle PowerPoint gratuit de cas clinique","Cas clinique"],
    "artificial-intelligence-presentation":["Modèle PowerPoint gratuit sur l’intelligence artificielle","Intelligence artificielle"], "creative-portfolio-presentation":["Modèle PowerPoint gratuit de portfolio créatif","Portfolio créatif"], "product-roadmap-presentation":["Modèle PowerPoint gratuit de feuille de route produit","Feuille de route produit"],
  },
  es: {
    "business-plan-presentation":["Plantilla PowerPoint gratis de plan de negocio","Plan de negocio"], "startup-pitch-deck":["Plantilla gratis de pitch deck para startups","Pitch deck de startup"], "company-profile-presentation":["Plantilla PowerPoint gratis de perfil de empresa","Perfil de empresa"],
    "marketing-plan-presentation":["Plantilla PowerPoint gratis de plan de marketing","Plan de marketing"], "project-proposal-presentation":["Plantilla PowerPoint gratis de propuesta de proyecto","Propuesta de proyecto"], "sales-report-presentation":["Plantilla PowerPoint gratis de informe de ventas","Informe de ventas"],
    "lesson-plan-presentation":["Plantilla PowerPoint gratis de plan de clase","Plan de clase"], "thesis-defense-presentation":["Plantilla PowerPoint gratis para defensa de tesis","Defensa de tesis"], "clinical-case-presentation":["Plantilla PowerPoint gratis de caso clínico","Caso clínico"],
    "artificial-intelligence-presentation":["Plantilla PowerPoint gratis de inteligencia artificial","Inteligencia artificial"], "creative-portfolio-presentation":["Plantilla PowerPoint gratis de portafolio creativo","Portafolio creativo"], "product-roadmap-presentation":["Plantilla PowerPoint gratis de hoja de ruta de producto","Hoja de ruta de producto"],
  },
  ru: {
    "business-plan-presentation":["Бесплатный шаблон бизнес-плана PowerPoint","Бизнес-план"], "startup-pitch-deck":["Бесплатный шаблон питч-дека стартапа","Питч-дек стартапа"], "company-profile-presentation":["Бесплатный шаблон презентации компании","О компании"],
    "marketing-plan-presentation":["Бесплатный шаблон маркетингового плана PowerPoint","Маркетинговый план"], "project-proposal-presentation":["Бесплатный шаблон проектного предложения PowerPoint","Проектное предложение"], "sales-report-presentation":["Бесплатный шаблон отчёта о продажах PowerPoint","Отчёт о продажах"],
    "lesson-plan-presentation":["Бесплатный шаблон плана урока PowerPoint","План урока"], "thesis-defense-presentation":["Бесплатный шаблон защиты диссертации PowerPoint","Защита диссертации"], "clinical-case-presentation":["Бесплатный шаблон клинического случая PowerPoint","Клинический случай"],
    "artificial-intelligence-presentation":["Бесплатный шаблон PowerPoint об искусственном интеллекте","Искусственный интеллект"], "creative-portfolio-presentation":["Бесплатный шаблон творческого портфолио PowerPoint","Творческое портфолио"], "product-roadmap-presentation":["Бесплатный шаблон дорожной карты продукта PowerPoint","Дорожная карта продукта"],
  },
};

const localizedDailyNames: Partial<Record<Locale, Record<string, [string, string]>>> = {
  "zh-CN": {
    "vintage-small-business-plan":["免费复古小企业商业计划 PowerPoint 模板","复古小企业商业计划"], "retail-startup-pitch-deck":["免费零售创业融资路演 PPT 模板","零售创业路演"], "modern-company-overview-presentation":["免费现代公司概览 PowerPoint 模板","现代公司概览"],
    "campaign-marketing-plan-presentation":["免费营销活动计划 PowerPoint 模板","营销活动计划"], "blueprint-project-proposal":["免费蓝图风项目提案 PowerPoint 模板","蓝图风项目提案"], "sales-performance-review-presentation":["免费销售业绩复盘 PowerPoint 模板","销售业绩复盘"],
    "yellow-lesson-plan-presentation":["免费黄色教学计划 PowerPoint 模板","黄色教学计划"], "green-thesis-defense-presentation":["免费绿色论文答辩 PowerPoint 模板","绿色论文答辩"], "modern-clinical-case-presentation":["免费现代临床病例 PowerPoint 模板","现代临床病例"],
    "ai-strategy-presentation":["免费 AI 战略 PowerPoint 模板","AI 战略"], "y2k-creative-portfolio":["免费 Y2K 创意作品集 PowerPoint 模板","Y2K 创意作品集"], "quarterly-product-roadmap":["免费季度产品路线图 PowerPoint 模板","季度产品路线图"],
  },
  "zh-TW": {
    "vintage-small-business-plan":["免費復古小型企業商業計畫 PowerPoint 範本","復古小型企業商業計畫"], "retail-startup-pitch-deck":["免費零售新創募資簡報範本","零售新創簡報"], "modern-company-overview-presentation":["免費現代公司概覽 PowerPoint 範本","現代公司概覽"],
    "campaign-marketing-plan-presentation":["免費行銷活動計畫 PowerPoint 範本","行銷活動計畫"], "blueprint-project-proposal":["免費藍圖風專案提案 PowerPoint 範本","藍圖風專案提案"], "sales-performance-review-presentation":["免費銷售績效檢討 PowerPoint 範本","銷售績效檢討"],
    "yellow-lesson-plan-presentation":["免費黃色教學計畫 PowerPoint 範本","黃色教學計畫"], "green-thesis-defense-presentation":["免費綠色論文答辯 PowerPoint 範本","綠色論文答辯"], "modern-clinical-case-presentation":["免費現代臨床病例 PowerPoint 範本","現代臨床病例"],
    "ai-strategy-presentation":["免費 AI 策略 PowerPoint 範本","AI 策略"], "y2k-creative-portfolio":["免費 Y2K 創意作品集 PowerPoint 範本","Y2K 創意作品集"], "quarterly-product-roadmap":["免費季度產品路線圖 PowerPoint 範本","季度產品路線圖"],
  },
  ja: {
    "vintage-small-business-plan":["無料ヴィンテージ小規模事業計画 PowerPoint テンプレート","小規模事業計画"], "retail-startup-pitch-deck":["無料小売スタートアップ向けピッチ資料","小売スタートアップ・ピッチ"], "modern-company-overview-presentation":["無料モダン会社概要 PowerPoint テンプレート","モダン会社概要"],
    "campaign-marketing-plan-presentation":["無料キャンペーン計画 PowerPoint テンプレート","キャンペーン計画"], "blueprint-project-proposal":["無料ブループリント型プロジェクト提案テンプレート","ブループリント型提案"], "sales-performance-review-presentation":["無料営業実績レビュー PowerPoint テンプレート","営業実績レビュー"],
    "yellow-lesson-plan-presentation":["無料イエロー授業計画 PowerPoint テンプレート","イエロー授業計画"], "green-thesis-defense-presentation":["無料グリーン論文審査 PowerPoint テンプレート","グリーン論文審査"], "modern-clinical-case-presentation":["無料モダン臨床症例 PowerPoint テンプレート","モダン臨床症例"],
    "ai-strategy-presentation":["無料 AI 戦略 PowerPoint テンプレート","AI 戦略"], "y2k-creative-portfolio":["無料 Y2K クリエイティブポートフォリオ","Y2K ポートフォリオ"], "quarterly-product-roadmap":["無料四半期プロダクトロードマップ PowerPoint","四半期ロードマップ"],
  },
  ko: {
    "vintage-small-business-plan":["무료 빈티지 소기업 사업계획서 PowerPoint 템플릿","소기업 사업계획서"], "retail-startup-pitch-deck":["무료 리테일 스타트업 피치덱 템플릿","리테일 스타트업 피치덱"], "modern-company-overview-presentation":["무료 모던 회사 개요 PowerPoint 템플릿","모던 회사 개요"],
    "campaign-marketing-plan-presentation":["무료 캠페인 마케팅 계획 PowerPoint 템플릿","캠페인 마케팅 계획"], "blueprint-project-proposal":["무료 블루프린트 프로젝트 제안 템플릿","블루프린트 프로젝트 제안"], "sales-performance-review-presentation":["무료 영업 성과 리뷰 PowerPoint 템플릿","영업 성과 리뷰"],
    "yellow-lesson-plan-presentation":["무료 옐로 수업 계획 PowerPoint 템플릿","옐로 수업 계획"], "green-thesis-defense-presentation":["무료 그린 학위 논문 발표 PowerPoint 템플릿","그린 논문 발표"], "modern-clinical-case-presentation":["무료 모던 임상 사례 PowerPoint 템플릿","모던 임상 사례"],
    "ai-strategy-presentation":["무료 AI 전략 PowerPoint 템플릿","AI 전략"], "y2k-creative-portfolio":["무료 Y2K 크리에이티브 포트폴리오 템플릿","Y2K 포트폴리오"], "quarterly-product-roadmap":["무료 분기별 제품 로드맵 PowerPoint 템플릿","분기별 제품 로드맵"],
  },
  fr: {
    "vintage-small-business-plan":["Modèle PowerPoint gratuit de business plan vintage","Business plan vintage"], "retail-startup-pitch-deck":["Pitch deck gratuit pour startup de commerce","Pitch deck retail"], "modern-company-overview-presentation":["Modèle PowerPoint gratuit de présentation moderne d’entreprise","Présentation moderne d’entreprise"],
    "campaign-marketing-plan-presentation":["Modèle PowerPoint gratuit de campagne marketing","Campagne marketing"], "blueprint-project-proposal":["Modèle PowerPoint gratuit de proposition de projet blueprint","Proposition blueprint"], "sales-performance-review-presentation":["Modèle PowerPoint gratuit de revue des performances commerciales","Performance commerciale"],
    "yellow-lesson-plan-presentation":["Modèle PowerPoint jaune gratuit de plan de cours","Plan de cours jaune"], "green-thesis-defense-presentation":["Modèle PowerPoint vert gratuit de soutenance","Soutenance verte"], "modern-clinical-case-presentation":["Modèle PowerPoint gratuit de cas clinique moderne","Cas clinique moderne"],
    "ai-strategy-presentation":["Modèle PowerPoint gratuit de stratégie IA","Stratégie IA"], "y2k-creative-portfolio":["Modèle PowerPoint gratuit de portfolio créatif Y2K","Portfolio Y2K"], "quarterly-product-roadmap":["Modèle PowerPoint gratuit de feuille de route trimestrielle","Feuille de route trimestrielle"],
  },
  es: {
    "vintage-small-business-plan":["Plantilla PowerPoint gratis de plan de negocio vintage","Plan de negocio vintage"], "retail-startup-pitch-deck":["Pitch deck gratis para startup de retail","Pitch deck de retail"], "modern-company-overview-presentation":["Plantilla PowerPoint gratis de perfil moderno de empresa","Perfil moderno de empresa"],
    "campaign-marketing-plan-presentation":["Plantilla PowerPoint gratis de campaña de marketing","Campaña de marketing"], "blueprint-project-proposal":["Plantilla PowerPoint gratis de propuesta de proyecto blueprint","Propuesta blueprint"], "sales-performance-review-presentation":["Plantilla PowerPoint gratis de revisión del rendimiento de ventas","Rendimiento de ventas"],
    "yellow-lesson-plan-presentation":["Plantilla PowerPoint amarilla gratis para plan de clase","Plan de clase amarillo"], "green-thesis-defense-presentation":["Plantilla PowerPoint verde gratis para defensa de tesis","Defensa de tesis verde"], "modern-clinical-case-presentation":["Plantilla PowerPoint gratis de caso clínico moderno","Caso clínico moderno"],
    "ai-strategy-presentation":["Plantilla PowerPoint gratis de estrategia de IA","Estrategia de IA"], "y2k-creative-portfolio":["Plantilla PowerPoint gratis de portafolio creativo Y2K","Portafolio Y2K"], "quarterly-product-roadmap":["Plantilla PowerPoint gratis de hoja de ruta trimestral","Hoja de ruta trimestral"],
  },
  ru: {
    "vintage-small-business-plan":["Бесплатный винтажный шаблон бизнес-плана PowerPoint","Винтажный бизнес-план"], "retail-startup-pitch-deck":["Бесплатный питч-дек розничного стартапа","Питч-дек retail-стартапа"], "modern-company-overview-presentation":["Бесплатный современный шаблон презентации компании","Современная презентация компании"],
    "campaign-marketing-plan-presentation":["Бесплатный шаблон маркетинговой кампании PowerPoint","Маркетинговая кампания"], "blueprint-project-proposal":["Бесплатный шаблон проектного предложения blueprint","Проектное предложение blueprint"], "sales-performance-review-presentation":["Бесплатный шаблон обзора эффективности продаж","Эффективность продаж"],
    "yellow-lesson-plan-presentation":["Бесплатный жёлтый шаблон плана урока PowerPoint","Жёлтый план урока"], "green-thesis-defense-presentation":["Бесплатный зелёный шаблон защиты диссертации","Зелёная защита диссертации"], "modern-clinical-case-presentation":["Бесплатный современный шаблон клинического случая","Современный клинический случай"],
    "ai-strategy-presentation":["Бесплатный шаблон стратегии ИИ PowerPoint","Стратегия ИИ"], "y2k-creative-portfolio":["Бесплатный шаблон творческого портфолио Y2K","Портфолио Y2K"], "quarterly-product-roadmap":["Бесплатный шаблон квартальной дорожной карты продукта","Квартальная дорожная карта"],
  },
};

const localized20260910Names: Partial<Record<Locale, Record<string, [string, string]>>> = {
  "zh-CN": {
    "restaurant-launch-business-plan":["免费餐厅开业商业计划 PowerPoint 模板","餐厅开业商业计划"], "deep-tech-startup-pitch-deck":["免费硬科技创业融资路演 PPT 模板","硬科技创业路演"], "retro-company-profile-presentation":["免费复古公司介绍 PowerPoint 模板","复古公司介绍"],
    "event-marketing-plan-presentation":["免费活动营销计划 PowerPoint 模板","活动营销计划"], "road-construction-project-proposal":["免费道路建设项目提案 PowerPoint 模板","道路建设项目提案"], "weekly-sales-report-presentation":["免费每周销售报告 PowerPoint 模板","每周销售报告"],
    "grammar-lesson-plan-presentation":["免费语法课程计划 PowerPoint 模板","语法课程计划"], "monochrome-thesis-defense-presentation":["免费黑白论文答辩 PowerPoint 模板","黑白论文答辩"], "patient-recovery-clinical-case":["免费患者康复临床病例 PowerPoint 模板","患者康复临床病例"],
    "ai-governance-presentation":["免费 AI 治理 PowerPoint 模板","AI 治理"], "architecture-portfolio-presentation":["免费建筑作品集 PowerPoint 模板","建筑作品集"], "release-train-product-roadmap":["免费发布列车产品路线图 PowerPoint 模板","发布列车产品路线图"],
  },
  "zh-TW": {
    "restaurant-launch-business-plan":["免費餐廳開業商業計畫 PowerPoint 範本","餐廳開業商業計畫"], "deep-tech-startup-pitch-deck":["免費硬科技新創募資簡報範本","硬科技新創簡報"], "retro-company-profile-presentation":["免費復古公司介紹 PowerPoint 範本","復古公司介紹"],
    "event-marketing-plan-presentation":["免費活動行銷計畫 PowerPoint 範本","活動行銷計畫"], "road-construction-project-proposal":["免費道路建設專案提案 PowerPoint 範本","道路建設專案提案"], "weekly-sales-report-presentation":["免費每週銷售報告 PowerPoint 範本","每週銷售報告"],
    "grammar-lesson-plan-presentation":["免費文法課程計畫 PowerPoint 範本","文法課程計畫"], "monochrome-thesis-defense-presentation":["免費黑白論文答辯 PowerPoint 範本","黑白論文答辯"], "patient-recovery-clinical-case":["免費病患康復臨床病例 PowerPoint 範本","病患康復臨床病例"],
    "ai-governance-presentation":["免費 AI 治理 PowerPoint 範本","AI 治理"], "architecture-portfolio-presentation":["免費建築作品集 PowerPoint 範本","建築作品集"], "release-train-product-roadmap":["免費發布列車產品路線圖 PowerPoint 範本","發布列車產品路線圖"],
  },
  ja: {
    "restaurant-launch-business-plan":["無料レストラン開業事業計画 PowerPoint テンプレート","レストラン開業事業計画"], "deep-tech-startup-pitch-deck":["無料ディープテック・スタートアップ向けピッチ資料","ディープテック・ピッチ"], "retro-company-profile-presentation":["無料レトロ会社概要 PowerPoint テンプレート","レトロ会社概要"],
    "event-marketing-plan-presentation":["無料イベントマーケティング計画 PowerPoint テンプレート","イベントマーケティング計画"], "road-construction-project-proposal":["無料道路建設プロジェクト提案 PowerPoint テンプレート","道路建設プロジェクト提案"], "weekly-sales-report-presentation":["無料週間営業レポート PowerPoint テンプレート","週間営業レポート"],
    "grammar-lesson-plan-presentation":["無料文法授業計画 PowerPoint テンプレート","文法授業計画"], "monochrome-thesis-defense-presentation":["無料モノクロ論文審査 PowerPoint テンプレート","モノクロ論文審査"], "patient-recovery-clinical-case":["無料患者回復臨床症例 PowerPoint テンプレート","患者回復臨床症例"],
    "ai-governance-presentation":["無料 AI ガバナンス PowerPoint テンプレート","AI ガバナンス"], "architecture-portfolio-presentation":["無料建築ポートフォリオ PowerPoint テンプレート","建築ポートフォリオ"], "release-train-product-roadmap":["無料リリーストレイン製品ロードマップ PowerPoint","リリーストレイン・ロードマップ"],
  },
  ko: {
    "restaurant-launch-business-plan":["무료 레스토랑 오픈 사업계획서 PowerPoint 템플릿","레스토랑 오픈 사업계획서"], "deep-tech-startup-pitch-deck":["무료 딥테크 스타트업 피치덱 템플릿","딥테크 스타트업 피치덱"], "retro-company-profile-presentation":["무료 레트로 회사 소개 PowerPoint 템플릿","레트로 회사 소개"],
    "event-marketing-plan-presentation":["무료 이벤트 마케팅 계획 PowerPoint 템플릿","이벤트 마케팅 계획"], "road-construction-project-proposal":["무료 도로 건설 프로젝트 제안 PowerPoint 템플릿","도로 건설 프로젝트 제안"], "weekly-sales-report-presentation":["무료 주간 영업 보고서 PowerPoint 템플릿","주간 영업 보고서"],
    "grammar-lesson-plan-presentation":["무료 문법 수업 계획 PowerPoint 템플릿","문법 수업 계획"], "monochrome-thesis-defense-presentation":["무료 모노크롬 학위 논문 발표 PowerPoint 템플릿","모노크롬 논문 발표"], "patient-recovery-clinical-case":["무료 환자 회복 임상 사례 PowerPoint 템플릿","환자 회복 임상 사례"],
    "ai-governance-presentation":["무료 AI 거버넌스 PowerPoint 템플릿","AI 거버넌스"], "architecture-portfolio-presentation":["무료 건축 포트폴리오 PowerPoint 템플릿","건축 포트폴리오"], "release-train-product-roadmap":["무료 릴리스 트레인 제품 로드맵 PowerPoint 템플릿","릴리스 트레인 로드맵"],
  },
  fr: {
    "restaurant-launch-business-plan":["Modèle PowerPoint gratuit de business plan pour ouverture de restaurant","Business plan de restaurant"], "deep-tech-startup-pitch-deck":["Pitch deck gratuit pour startup deep tech","Pitch deck deep tech"], "retro-company-profile-presentation":["Modèle PowerPoint gratuit de présentation d’entreprise rétro","Présentation d’entreprise rétro"],
    "event-marketing-plan-presentation":["Modèle PowerPoint gratuit de plan marketing événementiel","Plan marketing événementiel"], "road-construction-project-proposal":["Modèle PowerPoint gratuit de proposition de construction routière","Proposition de construction routière"], "weekly-sales-report-presentation":["Modèle PowerPoint gratuit de rapport commercial hebdomadaire","Rapport commercial hebdomadaire"],
    "grammar-lesson-plan-presentation":["Modèle PowerPoint gratuit de cours de grammaire","Cours de grammaire"], "monochrome-thesis-defense-presentation":["Modèle PowerPoint monochrome gratuit de soutenance","Soutenance monochrome"], "patient-recovery-clinical-case":["Modèle PowerPoint gratuit de cas clinique de récupération","Cas clinique de récupération"],
    "ai-governance-presentation":["Modèle PowerPoint gratuit de gouvernance de l’IA","Gouvernance de l’IA"], "architecture-portfolio-presentation":["Modèle PowerPoint gratuit de portfolio d’architecture","Portfolio d’architecture"], "release-train-product-roadmap":["Modèle PowerPoint gratuit de feuille de route des versions","Feuille de route des versions"],
  },
  es: {
    "restaurant-launch-business-plan":["Plantilla PowerPoint gratis de plan de negocio para abrir un restaurante","Plan de negocio de restaurante"], "deep-tech-startup-pitch-deck":["Pitch deck gratis para startup deep tech","Pitch deck deep tech"], "retro-company-profile-presentation":["Plantilla PowerPoint gratis de perfil de empresa retro","Perfil de empresa retro"],
    "event-marketing-plan-presentation":["Plantilla PowerPoint gratis de plan de marketing de eventos","Plan de marketing de eventos"], "road-construction-project-proposal":["Plantilla PowerPoint gratis de propuesta de construcción vial","Propuesta de construcción vial"], "weekly-sales-report-presentation":["Plantilla PowerPoint gratis de informe semanal de ventas","Informe semanal de ventas"],
    "grammar-lesson-plan-presentation":["Plantilla PowerPoint gratis de plan de clase de gramática","Clase de gramática"], "monochrome-thesis-defense-presentation":["Plantilla PowerPoint monocroma gratis para defensa de tesis","Defensa de tesis monocroma"], "patient-recovery-clinical-case":["Plantilla PowerPoint gratis de caso clínico de recuperación","Caso clínico de recuperación"],
    "ai-governance-presentation":["Plantilla PowerPoint gratis de gobernanza de IA","Gobernanza de IA"], "architecture-portfolio-presentation":["Plantilla PowerPoint gratis de portafolio de arquitectura","Portafolio de arquitectura"], "release-train-product-roadmap":["Plantilla PowerPoint gratis de hoja de ruta de lanzamientos","Hoja de ruta de lanzamientos"],
  },
  ru: {
    "restaurant-launch-business-plan":["Бесплатный шаблон бизнес-плана открытия ресторана PowerPoint","Бизнес-план ресторана"], "deep-tech-startup-pitch-deck":["Бесплатный питч-дек deep tech стартапа","Питч-дек deep tech"], "retro-company-profile-presentation":["Бесплатный ретро-шаблон презентации компании","Ретро-презентация компании"],
    "event-marketing-plan-presentation":["Бесплатный шаблон плана событийного маркетинга PowerPoint","План событийного маркетинга"], "road-construction-project-proposal":["Бесплатный шаблон предложения дорожного строительства PowerPoint","Предложение дорожного строительства"], "weekly-sales-report-presentation":["Бесплатный шаблон еженедельного отчёта о продажах PowerPoint","Еженедельный отчёт о продажах"],
    "grammar-lesson-plan-presentation":["Бесплатный шаблон урока грамматики PowerPoint","Урок грамматики"], "monochrome-thesis-defense-presentation":["Бесплатный монохромный шаблон защиты диссертации PowerPoint","Монохромная защита диссертации"], "patient-recovery-clinical-case":["Бесплатный шаблон клинического случая восстановления пациента","Клинический случай восстановления"],
    "ai-governance-presentation":["Бесплатный шаблон управления ИИ PowerPoint","Управление ИИ"], "architecture-portfolio-presentation":["Бесплатный шаблон архитектурного портфолио PowerPoint","Архитектурное портфолио"], "release-train-product-roadmap":["Бесплатный шаблон дорожной карты релизов PowerPoint","Дорожная карта релизов"],
  },
};

const localized20260910Round2Names: Partial<Record<Locale, Record<string, [string, string]>>> = {
  "zh-CN": {
    "circular-fashion-business-plan":["免费循环时尚商业计划 PowerPoint 模板","循环时尚商业计划"], "fintech-control-room-pitch-deck":["免费金融科技创业融资路演 PPT 模板","金融科技控制室路演"], "structural-grid-company-profile":["免费建筑公司介绍 PowerPoint 模板","结构网格公司介绍"],
    "digital-channel-launch-plan":["免费数字营销发布计划 PowerPoint 模板","数字渠道发布计划"], "engineering-systems-project-proposal":["免费工程系统项目提案 PowerPoint 模板","工程系统提案"], "quarterly-sales-review-presentation":["免费季度销售复盘 PowerPoint 模板","季度销售复盘"],
    "constellation-lesson-plan-presentation":["免费星座课程计划 PowerPoint 模板","星座课程计划"], "evidence-coding-thesis-defense":["免费定性研究论文答辩 PowerPoint 模板","证据编码论文答辩"], "clinical-decision-board-case":["免费临床决策病例 PowerPoint 模板","临床决策病例"],
    "cyber-resilience-technology-brief":["免费网络韧性技术 PowerPoint 模板","网络韧性技术简报"], "fashion-pattern-portfolio":["免费时装设计作品集 PowerPoint 模板","时装纸样作品集"], "dependency-calendar-product-roadmap":["免费依赖日历产品路线图 PowerPoint 模板","依赖日历路线图"],
  },
  "zh-TW": {
    "circular-fashion-business-plan":["免費循環時尚商業計畫 PowerPoint 範本","循環時尚商業計畫"], "fintech-control-room-pitch-deck":["免費金融科技新創募資簡報範本","金融科技控制室簡報"], "structural-grid-company-profile":["免費營造公司介紹 PowerPoint 範本","結構網格公司介紹"],
    "digital-channel-launch-plan":["免費數位行銷發布計畫 PowerPoint 範本","數位管道發布計畫"], "engineering-systems-project-proposal":["免費工程系統專案提案 PowerPoint 範本","工程系統提案"], "quarterly-sales-review-presentation":["免費季度銷售回顧 PowerPoint 範本","季度銷售回顧"],
    "constellation-lesson-plan-presentation":["免費星座課程計畫 PowerPoint 範本","星座課程計畫"], "evidence-coding-thesis-defense":["免費質性研究論文答辯 PowerPoint 範本","證據編碼論文答辯"], "clinical-decision-board-case":["免費臨床決策病例 PowerPoint 範本","臨床決策病例"],
    "cyber-resilience-technology-brief":["免費網路韌性技術 PowerPoint 範本","網路韌性技術簡報"], "fashion-pattern-portfolio":["免費時裝設計作品集 PowerPoint 範本","時裝紙樣作品集"], "dependency-calendar-product-roadmap":["免費依賴日曆產品路線圖 PowerPoint 範本","依賴日曆路線圖"],
  },
  ja: {
    "circular-fashion-business-plan":["無料循環型ファッション事業計画 PowerPoint テンプレート","循環型ファッション事業計画"], "fintech-control-room-pitch-deck":["無料 FinTech スタートアップ・ピッチデッキ","FinTech コントロールルーム"], "structural-grid-company-profile":["無料建設会社概要 PowerPoint テンプレート","構造グリッド会社概要"],
    "digital-channel-launch-plan":["無料デジタルマーケティング発表計画 PowerPoint","デジタルチャネル発表計画"], "engineering-systems-project-proposal":["無料エンジニアリングシステム提案 PowerPoint","エンジニアリングシステム提案"], "quarterly-sales-review-presentation":["無料四半期営業レビュー PowerPoint テンプレート","四半期営業レビュー"],
    "constellation-lesson-plan-presentation":["無料星座授業計画 PowerPoint テンプレート","星座授業計画"], "evidence-coding-thesis-defense":["無料質的研究論文審査 PowerPoint テンプレート","エビデンスコーディング論文審査"], "clinical-decision-board-case":["無料臨床意思決定症例 PowerPoint テンプレート","臨床意思決定症例"],
    "cyber-resilience-technology-brief":["無料サイバーレジリエンス技術 PowerPoint","サイバーレジリエンス技術概要"], "fashion-pattern-portfolio":["無料ファッションデザイン・ポートフォリオ PowerPoint","ファッションパターン・ポートフォリオ"], "dependency-calendar-product-roadmap":["無料依存関係カレンダー製品ロードマップ","依存関係カレンダー"],
  },
  ko: {
    "circular-fashion-business-plan":["무료 순환 패션 사업계획서 PowerPoint 템플릿","순환 패션 사업계획서"], "fintech-control-room-pitch-deck":["무료 핀테크 스타트업 피치덱 템플릿","핀테크 컨트롤룸 피치덱"], "structural-grid-company-profile":["무료 건설 회사 소개 PowerPoint 템플릿","구조 그리드 회사 소개"],
    "digital-channel-launch-plan":["무료 디지털 마케팅 출시 계획 PowerPoint 템플릿","디지털 채널 출시 계획"], "engineering-systems-project-proposal":["무료 엔지니어링 시스템 프로젝트 제안 템플릿","엔지니어링 시스템 제안"], "quarterly-sales-review-presentation":["무료 분기별 영업 리뷰 PowerPoint 템플릿","분기별 영업 리뷰"],
    "constellation-lesson-plan-presentation":["무료 별자리 수업 계획 PowerPoint 템플릿","별자리 수업 계획"], "evidence-coding-thesis-defense":["무료 질적 연구 학위 논문 발표 PowerPoint 템플릿","근거 코딩 논문 발표"], "clinical-decision-board-case":["무료 임상 의사결정 사례 PowerPoint 템플릿","임상 의사결정 사례"],
    "cyber-resilience-technology-brief":["무료 사이버 회복탄력성 기술 PowerPoint 템플릿","사이버 회복탄력성 브리프"], "fashion-pattern-portfolio":["무료 패션 디자인 포트폴리오 PowerPoint 템플릿","패션 패턴 포트폴리오"], "dependency-calendar-product-roadmap":["무료 종속성 캘린더 제품 로드맵 PowerPoint","종속성 캘린더 로드맵"],
  },
  fr: {
    "circular-fashion-business-plan":["Modèle PowerPoint gratuit de business plan de mode circulaire","Business plan de mode circulaire"], "fintech-control-room-pitch-deck":["Pitch deck gratuit pour startup FinTech","Pitch deck FinTech control room"], "structural-grid-company-profile":["Modèle PowerPoint gratuit de profil d’entreprise de construction","Profil d’entreprise structurel"],
    "digital-channel-launch-plan":["Modèle PowerPoint gratuit de lancement marketing numérique","Plan de lancement digital"], "engineering-systems-project-proposal":["Modèle PowerPoint gratuit de proposition de système d’ingénierie","Proposition de système d’ingénierie"], "quarterly-sales-review-presentation":["Modèle PowerPoint gratuit de revue commerciale trimestrielle","Revue commerciale trimestrielle"],
    "constellation-lesson-plan-presentation":["Modèle PowerPoint gratuit de cours sur les constellations","Cours sur les constellations"], "evidence-coding-thesis-defense":["Modèle PowerPoint gratuit de soutenance de recherche qualitative","Soutenance de codage des preuves"], "clinical-decision-board-case":["Modèle PowerPoint gratuit de cas de décision clinique","Cas de décision clinique"],
    "cyber-resilience-technology-brief":["Modèle PowerPoint gratuit de cyber-résilience","Brief technologique de cyber-résilience"], "fashion-pattern-portfolio":["Modèle PowerPoint gratuit de portfolio de mode","Portfolio de patronage de mode"], "dependency-calendar-product-roadmap":["Modèle PowerPoint gratuit de feuille de route des dépendances","Feuille de route des dépendances"],
  },
  es: {
    "circular-fashion-business-plan":["Plantilla PowerPoint gratis de plan de negocio de moda circular","Plan de negocio de moda circular"], "fintech-control-room-pitch-deck":["Pitch deck gratis para startup FinTech","Pitch deck FinTech control room"], "structural-grid-company-profile":["Plantilla PowerPoint gratis de perfil de empresa constructora","Perfil de empresa estructural"],
    "digital-channel-launch-plan":["Plantilla PowerPoint gratis de lanzamiento de marketing digital","Plan de lanzamiento digital"], "engineering-systems-project-proposal":["Plantilla PowerPoint gratis de propuesta de sistemas de ingeniería","Propuesta de sistemas de ingeniería"], "quarterly-sales-review-presentation":["Plantilla PowerPoint gratis de revisión trimestral de ventas","Revisión trimestral de ventas"],
    "constellation-lesson-plan-presentation":["Plantilla PowerPoint gratis de clase sobre constelaciones","Clase sobre constelaciones"], "evidence-coding-thesis-defense":["Plantilla PowerPoint gratis de defensa de investigación cualitativa","Defensa de codificación de evidencias"], "clinical-decision-board-case":["Plantilla PowerPoint gratis de caso de decisión clínica","Caso de decisión clínica"],
    "cyber-resilience-technology-brief":["Plantilla PowerPoint gratis de ciberresiliencia","Brief tecnológico de ciberresiliencia"], "fashion-pattern-portfolio":["Plantilla PowerPoint gratis de portafolio de moda","Portafolio de patronaje de moda"], "dependency-calendar-product-roadmap":["Plantilla PowerPoint gratis de hoja de ruta de dependencias","Hoja de ruta de dependencias"],
  },
  ru: {
    "circular-fashion-business-plan":["Бесплатный шаблон бизнес-плана циркулярной моды PowerPoint","Бизнес-план циркулярной моды"], "fintech-control-room-pitch-deck":["Бесплатный питч-дек FinTech-стартапа","Питч-дек FinTech control room"], "structural-grid-company-profile":["Бесплатный шаблон презентации строительной компании","Профиль строительной компании"],
    "digital-channel-launch-plan":["Бесплатный шаблон плана запуска цифрового маркетинга","План запуска цифровых каналов"], "engineering-systems-project-proposal":["Бесплатный шаблон предложения инженерной системы","Предложение инженерной системы"], "quarterly-sales-review-presentation":["Бесплатный шаблон квартального обзора продаж","Квартальный обзор продаж"],
    "constellation-lesson-plan-presentation":["Бесплатный шаблон урока о созвездиях PowerPoint","Урок о созвездиях"], "evidence-coding-thesis-defense":["Бесплатный шаблон защиты качественного исследования","Защита кодирования доказательств"], "clinical-decision-board-case":["Бесплатный шаблон клинического случая принятия решений","Клинический случай решений"],
    "cyber-resilience-technology-brief":["Бесплатный шаблон презентации о киберустойчивости","Обзор киберустойчивости"], "fashion-pattern-portfolio":["Бесплатный шаблон портфолио дизайна одежды","Портфолио модных выкроек"], "dependency-calendar-product-roadmap":["Бесплатный шаблон календарной дорожной карты зависимостей","Календарь зависимостей"],
  },
};

const localized20260911Names: Partial<Record<Locale, Record<string, [string, string]>>> = {
  "zh-CN": {
    "boutique-hotel-operating-plan": ["免费精品酒店商业计划 PowerPoint 模板", "精品酒店商业计划"],
    "medical-device-validation-pitch-deck": ["免费医疗器械创业融资路演 PowerPoint 模板", "医疗器械验证路演"],
    "logistics-network-company-profile": ["免费物流公司介绍 PowerPoint 模板", "物流网络公司介绍"],
    "real-estate-listing-marketing-plan": ["免费房地产营销计划 PowerPoint 模板", "房地产房源营销计划"],
    "urban-canopy-restoration-proposal": ["免费造林项目提案 PowerPoint 模板", "城市树冠修复提案"],
    "annual-sales-performance-review": ["免费年度销售业绩复盘 PowerPoint 模板", "年度销售业绩复盘"],
    "ancient-civilizations-history-lesson": ["免费古代文明历史课 PowerPoint 模板", "古代文明历史课"],
    "archival-humanities-thesis-defense": ["免费人文学科论文答辩 PowerPoint 模板", "档案人文论文答辩"],
    "behavioral-health-case-conference": ["免费行为健康病例汇报 PowerPoint 模板", "行为健康病例讨论"],
    "generative-ai-seminar-presentation": ["免费生成式 AI 研讨会 PowerPoint 模板", "生成式 AI 研讨会"],
    "ceramic-studio-portfolio": ["免费陶艺师作品集 PowerPoint 模板", "陶艺工作室作品集"],
    "platform-modernization-product-roadmap": ["免费技术产品路线图 PowerPoint 模板", "平台现代化路线图"],
  },
  "zh-TW": {
    "boutique-hotel-operating-plan": ["免費精品飯店商業計畫 PowerPoint 範本", "精品飯店商業計畫"],
    "medical-device-validation-pitch-deck": ["免費醫療器材新創募資簡報範本", "醫療器材驗證簡報"],
    "logistics-network-company-profile": ["免費物流公司介紹 PowerPoint 範本", "物流網路公司介紹"],
    "real-estate-listing-marketing-plan": ["免費房地產行銷計畫 PowerPoint 範本", "房源行銷計畫"],
    "urban-canopy-restoration-proposal": ["免費造林專案提案 PowerPoint 範本", "城市樹冠修復提案"],
    "annual-sales-performance-review": ["免費年度銷售績效回顧 PowerPoint 範本", "年度銷售績效回顧"],
    "ancient-civilizations-history-lesson": ["免費古代文明歷史課 PowerPoint 範本", "古代文明歷史課"],
    "archival-humanities-thesis-defense": ["免費人文學科論文答辯 PowerPoint 範本", "檔案人文論文答辯"],
    "behavioral-health-case-conference": ["免費行為健康病例報告 PowerPoint 範本", "行為健康病例討論"],
    "generative-ai-seminar-presentation": ["免費生成式 AI 研討會 PowerPoint 範本", "生成式 AI 研討會"],
    "ceramic-studio-portfolio": ["免費陶藝家作品集 PowerPoint 範本", "陶藝工作室作品集"],
    "platform-modernization-product-roadmap": ["免費技術產品路線圖 PowerPoint 範本", "平台現代化路線圖"],
  },
  ja: {
    "boutique-hotel-operating-plan": ["無料ブティックホテル事業計画 PowerPoint テンプレート", "ブティックホテル事業計画"],
    "medical-device-validation-pitch-deck": ["無料医療機器スタートアップ・ピッチデッキ", "医療機器検証ピッチ"],
    "logistics-network-company-profile": ["無料物流会社概要 PowerPoint テンプレート", "物流ネットワーク会社概要"],
    "real-estate-listing-marketing-plan": ["無料不動産マーケティング計画 PowerPoint", "物件マーケティング計画"],
    "urban-canopy-restoration-proposal": ["無料植林プロジェクト提案 PowerPoint", "都市樹冠再生提案"],
    "annual-sales-performance-review": ["無料年間営業実績レビュー PowerPoint", "年間営業実績レビュー"],
    "ancient-civilizations-history-lesson": ["無料古代文明歴史授業 PowerPoint", "古代文明歴史授業"],
    "archival-humanities-thesis-defense": ["無料人文学論文審査 PowerPoint テンプレート", "史料研究論文審査"],
    "behavioral-health-case-conference": ["無料行動健康症例発表 PowerPoint", "行動健康症例カンファレンス"],
    "generative-ai-seminar-presentation": ["無料生成 AI セミナー PowerPoint テンプレート", "生成 AI セミナー"],
    "ceramic-studio-portfolio": ["無料陶芸家ポートフォリオ PowerPoint", "陶芸スタジオ・ポートフォリオ"],
    "platform-modernization-product-roadmap": ["無料技術製品ロードマップ PowerPoint", "プラットフォーム刷新ロードマップ"],
  },
  ko: {
    "boutique-hotel-operating-plan": ["무료 부티크 호텔 사업계획서 PowerPoint 템플릿", "부티크 호텔 사업계획서"],
    "medical-device-validation-pitch-deck": ["무료 의료기기 스타트업 피치덱 템플릿", "의료기기 검증 피치덱"],
    "logistics-network-company-profile": ["무료 물류 회사 소개 PowerPoint 템플릿", "물류 네트워크 회사 소개"],
    "real-estate-listing-marketing-plan": ["무료 부동산 마케팅 계획 PowerPoint 템플릿", "매물 마케팅 계획"],
    "urban-canopy-restoration-proposal": ["무료 조림 프로젝트 제안 PowerPoint 템플릿", "도시 수관 복원 제안"],
    "annual-sales-performance-review": ["무료 연간 영업 성과 리뷰 PowerPoint 템플릿", "연간 영업 성과 리뷰"],
    "ancient-civilizations-history-lesson": ["무료 고대 문명 역사 수업 PowerPoint 템플릿", "고대 문명 역사 수업"],
    "archival-humanities-thesis-defense": ["무료 인문학 학위 논문 발표 PowerPoint", "기록 인문학 논문 발표"],
    "behavioral-health-case-conference": ["무료 행동 건강 사례 발표 PowerPoint 템플릿", "행동 건강 사례 회의"],
    "generative-ai-seminar-presentation": ["무료 생성형 AI 세미나 PowerPoint 템플릿", "생성형 AI 세미나"],
    "ceramic-studio-portfolio": ["무료 도예가 포트폴리오 PowerPoint 템플릿", "도예 스튜디오 포트폴리오"],
    "platform-modernization-product-roadmap": ["무료 기술 제품 로드맵 PowerPoint 템플릿", "플랫폼 현대화 로드맵"],
  },
  fr: {
    "boutique-hotel-operating-plan": ["Modèle PowerPoint gratuit de business plan d’hôtel boutique", "Business plan d’hôtel boutique"],
    "medical-device-validation-pitch-deck": ["Pitch deck gratuit de startup de dispositif médical", "Pitch de validation médicale"],
    "logistics-network-company-profile": ["Modèle PowerPoint gratuit de profil d’entreprise logistique", "Profil de réseau logistique"],
    "real-estate-listing-marketing-plan": ["Modèle PowerPoint gratuit de plan marketing immobilier", "Plan marketing immobilier"],
    "urban-canopy-restoration-proposal": ["Modèle PowerPoint gratuit de projet de reboisement", "Proposition de canopée urbaine"],
    "annual-sales-performance-review": ["Modèle PowerPoint gratuit de revue annuelle des ventes", "Revue annuelle des ventes"],
    "ancient-civilizations-history-lesson": ["Modèle PowerPoint gratuit de cours sur les civilisations anciennes", "Cours sur les civilisations anciennes"],
    "archival-humanities-thesis-defense": ["Modèle PowerPoint gratuit de soutenance en sciences humaines", "Soutenance de recherche archivistique"],
    "behavioral-health-case-conference": ["Modèle PowerPoint gratuit de cas en santé comportementale", "Cas de santé comportementale"],
    "generative-ai-seminar-presentation": ["Modèle PowerPoint gratuit de séminaire sur l’IA générative", "Séminaire sur l’IA générative"],
    "ceramic-studio-portfolio": ["Modèle PowerPoint gratuit de portfolio de céramiste", "Portfolio d’atelier de céramique"],
    "platform-modernization-product-roadmap": ["Modèle PowerPoint gratuit de feuille de route technologique", "Feuille de route de modernisation"],
  },
  es: {
    "boutique-hotel-operating-plan": ["Plantilla PowerPoint gratis de plan de negocio de hotel boutique", "Plan de negocio de hotel boutique"],
    "medical-device-validation-pitch-deck": ["Pitch deck gratis para startup de dispositivos médicos", "Pitch de validación médica"],
    "logistics-network-company-profile": ["Plantilla PowerPoint gratis de perfil de empresa logística", "Perfil de red logística"],
    "real-estate-listing-marketing-plan": ["Plantilla PowerPoint gratis de plan de marketing inmobiliario", "Plan de marketing inmobiliario"],
    "urban-canopy-restoration-proposal": ["Plantilla PowerPoint gratis de propuesta de reforestación", "Propuesta de dosel urbano"],
    "annual-sales-performance-review": ["Plantilla PowerPoint gratis de revisión anual de ventas", "Revisión anual de ventas"],
    "ancient-civilizations-history-lesson": ["Plantilla PowerPoint gratis de clase de civilizaciones antiguas", "Clase de civilizaciones antiguas"],
    "archival-humanities-thesis-defense": ["Plantilla PowerPoint gratis de defensa de tesis de humanidades", "Defensa de investigación archivística"],
    "behavioral-health-case-conference": ["Plantilla PowerPoint gratis de caso de salud conductual", "Caso de salud conductual"],
    "generative-ai-seminar-presentation": ["Plantilla PowerPoint gratis de seminario de IA generativa", "Seminario de IA generativa"],
    "ceramic-studio-portfolio": ["Plantilla PowerPoint gratis de portafolio de ceramista", "Portafolio de estudio cerámico"],
    "platform-modernization-product-roadmap": ["Plantilla PowerPoint gratis de hoja de ruta tecnológica", "Hoja de ruta de modernización"],
  },
  ru: {
    "boutique-hotel-operating-plan": ["Бесплатный шаблон бизнес-плана бутик-отеля PowerPoint", "Бизнес-план бутик-отеля"],
    "medical-device-validation-pitch-deck": ["Бесплатный питч-дек стартапа медицинского устройства", "Питч по валидации устройства"],
    "logistics-network-company-profile": ["Бесплатный шаблон презентации логистической компании", "Профиль логистической сети"],
    "real-estate-listing-marketing-plan": ["Бесплатный шаблон маркетингового плана недвижимости", "Маркетинговый план объекта"],
    "urban-canopy-restoration-proposal": ["Бесплатный шаблон предложения по лесовосстановлению", "Предложение по городской кроне"],
    "annual-sales-performance-review": ["Бесплатный шаблон годового обзора продаж PowerPoint", "Годовой обзор продаж"],
    "ancient-civilizations-history-lesson": ["Бесплатный шаблон урока о древних цивилизациях", "Урок о древних цивилизациях"],
    "archival-humanities-thesis-defense": ["Бесплатный шаблон защиты диссертации по гуманитарным наукам", "Защита архивного исследования"],
    "behavioral-health-case-conference": ["Бесплатный шаблон клинического случая по поведенческому здоровью", "Случай поведенческого здоровья"],
    "generative-ai-seminar-presentation": ["Бесплатный шаблон семинара по генеративному ИИ", "Семинар по генеративному ИИ"],
    "ceramic-studio-portfolio": ["Бесплатный шаблон портфолио художника-керамиста", "Портфолио керамической студии"],
    "platform-modernization-product-roadmap": ["Бесплатный шаблон технологической дорожной карты", "Дорожная карта модернизации"],
  },
};

const localized20260911Round2Names: Partial<Record<Locale, Record<string, [string, string]>>> = {
  "zh-CN": {
    "precision-agriculture-business-plan": ["免费精准农业商业计划 PowerPoint 模板", "精准农业商业计划"],
    "regenerative-food-marketplace-pitch-deck": ["免费有机食品创业融资路演 PowerPoint 模板", "再生食品市场路演"],
    "mobile-kitchen-company-profile": ["免费餐车公司介绍 PowerPoint 模板", "移动厨房公司介绍"],
    "artisan-bakery-marketing-plan": ["免费烘焙店营销计划 PowerPoint 模板", "手工烘焙营销计划"],
    "neighborhood-produce-market-proposal": ["免费生鲜市场项目提案 PowerPoint 模板", "社区生鲜市场提案"],
    "consultative-sales-strategy-report": ["免费销售策略报告 PowerPoint 模板", "顾问式销售策略报告"],
    "water-cycle-science-lesson": ["免费水循环科学课 PowerPoint 模板", "水循环科学课"],
    "adaptive-reuse-architecture-thesis-defense": ["免费建筑学论文答辩 PowerPoint 模板", "适应性再利用建筑答辩"],
    "cardiac-rehabilitation-clinical-case": ["免费心脏病学临床病例 PowerPoint 模板", "心脏康复临床病例"],
    "machine-learning-model-evaluation": ["免费机器学习演示 PowerPoint 模板", "机器学习模型评估"],
    "independent-musician-portfolio": ["免费音乐人作品集 PowerPoint 模板", "独立音乐人作品集"],
    "product-launch-timeline-roadmap": ["免费产品发布路线图 PowerPoint 模板", "产品发布路线图"],
  },
  "zh-TW": {
    "precision-agriculture-business-plan": ["免費精準農業商業計畫 PowerPoint 範本", "精準農業商業計畫"],
    "regenerative-food-marketplace-pitch-deck": ["免費有機食品新創募資簡報範本", "再生食品市場簡報"],
    "mobile-kitchen-company-profile": ["免費餐車公司介紹 PowerPoint 範本", "行動廚房公司介紹"],
    "artisan-bakery-marketing-plan": ["免費烘焙店行銷計畫 PowerPoint 範本", "手工烘焙行銷計畫"],
    "neighborhood-produce-market-proposal": ["免費生鮮市場專案提案 PowerPoint 範本", "社區生鮮市場提案"],
    "consultative-sales-strategy-report": ["免費銷售策略報告 PowerPoint 範本", "顧問式銷售策略報告"],
    "water-cycle-science-lesson": ["免費水循環科學課 PowerPoint 範本", "水循環科學課"],
    "adaptive-reuse-architecture-thesis-defense": ["免費建築論文答辯 PowerPoint 範本", "適應性再利用建築答辯"],
    "cardiac-rehabilitation-clinical-case": ["免費心臟病學臨床病例 PowerPoint 範本", "心臟復健臨床病例"],
    "machine-learning-model-evaluation": ["免費機器學習簡報 PowerPoint 範本", "機器學習模型評估"],
    "independent-musician-portfolio": ["免費音樂人作品集 PowerPoint 範本", "獨立音樂人作品集"],
    "product-launch-timeline-roadmap": ["免費產品發布路線圖 PowerPoint 範本", "產品發布時間軸路線圖"],
  },
  ja: {
    "precision-agriculture-business-plan": ["無料精密農業事業計画 PowerPoint テンプレート", "精密農業事業計画"],
    "regenerative-food-marketplace-pitch-deck": ["無料オーガニック食品スタートアップ・ピッチデッキ", "再生型食品市場ピッチ"],
    "mobile-kitchen-company-profile": ["無料フードトラック会社概要 PowerPoint テンプレート", "モバイルキッチン会社概要"],
    "artisan-bakery-marketing-plan": ["無料ベーカリーマーケティング計画 PowerPoint", "職人ベーカリー計画"],
    "neighborhood-produce-market-proposal": ["無料青果市場プロジェクト提案 PowerPoint", "地域青果市場提案"],
    "consultative-sales-strategy-report": ["無料営業戦略レポート PowerPoint テンプレート", "提案型営業戦略レポート"],
    "water-cycle-science-lesson": ["無料水循環理科授業 PowerPoint テンプレート", "水循環理科授業"],
    "adaptive-reuse-architecture-thesis-defense": ["無料建築論文審査 PowerPoint テンプレート", "建築再生論文審査"],
    "cardiac-rehabilitation-clinical-case": ["無料循環器臨床症例 PowerPoint テンプレート", "心臓リハビリ症例"],
    "machine-learning-model-evaluation": ["無料機械学習 PowerPoint テンプレート", "機械学習モデル評価"],
    "independent-musician-portfolio": ["無料ミュージシャン・ポートフォリオ PowerPoint", "独立音楽家ポートフォリオ"],
    "product-launch-timeline-roadmap": ["無料製品発売ロードマップ PowerPoint", "製品発売タイムライン"],
  },
  ko: {
    "precision-agriculture-business-plan": ["무료 정밀 농업 사업계획서 PowerPoint 템플릿", "정밀 농업 사업계획서"],
    "regenerative-food-marketplace-pitch-deck": ["무료 유기농 식품 스타트업 피치덱", "재생 식품 마켓 피치덱"],
    "mobile-kitchen-company-profile": ["무료 푸드트럭 회사 소개 PowerPoint 템플릿", "이동식 주방 회사 소개"],
    "artisan-bakery-marketing-plan": ["무료 베이커리 마케팅 계획 PowerPoint 템플릿", "장인 베이커리 마케팅"],
    "neighborhood-produce-market-proposal": ["무료 신선식품 시장 프로젝트 제안 템플릿", "지역 신선식품 시장 제안"],
    "consultative-sales-strategy-report": ["무료 영업 전략 보고서 PowerPoint 템플릿", "컨설팅 영업 전략 보고서"],
    "water-cycle-science-lesson": ["무료 물의 순환 과학 수업 PowerPoint 템플릿", "물의 순환 과학 수업"],
    "adaptive-reuse-architecture-thesis-defense": ["무료 건축학 논문 발표 PowerPoint 템플릿", "건축 재생 논문 발표"],
    "cardiac-rehabilitation-clinical-case": ["무료 심장학 임상 사례 PowerPoint 템플릿", "심장 재활 임상 사례"],
    "machine-learning-model-evaluation": ["무료 머신러닝 PowerPoint 템플릿", "머신러닝 모델 평가"],
    "independent-musician-portfolio": ["무료 뮤지션 포트폴리오 PowerPoint 템플릿", "인디 뮤지션 포트폴리오"],
    "product-launch-timeline-roadmap": ["무료 제품 출시 로드맵 PowerPoint 템플릿", "제품 출시 타임라인"],
  },
  fr: {
    "precision-agriculture-business-plan": ["Modèle PowerPoint gratuit de business plan d’agriculture de précision", "Business plan d’agriculture de précision"],
    "regenerative-food-marketplace-pitch-deck": ["Pitch deck gratuit de startup alimentaire bio", "Pitch de marché alimentaire régénératif"],
    "mobile-kitchen-company-profile": ["Modèle PowerPoint gratuit de profil de food truck", "Profil de cuisine mobile"],
    "artisan-bakery-marketing-plan": ["Modèle PowerPoint gratuit de plan marketing de boulangerie", "Plan marketing de boulangerie artisanale"],
    "neighborhood-produce-market-proposal": ["Modèle PowerPoint gratuit de projet de marché de produits frais", "Projet de marché de quartier"],
    "consultative-sales-strategy-report": ["Modèle PowerPoint gratuit de rapport de stratégie commerciale", "Rapport de vente consultative"],
    "water-cycle-science-lesson": ["Modèle PowerPoint gratuit de cours sur le cycle de l’eau", "Cours sur le cycle de l’eau"],
    "adaptive-reuse-architecture-thesis-defense": ["Modèle PowerPoint gratuit de soutenance en architecture", "Soutenance sur la réutilisation adaptative"],
    "cardiac-rehabilitation-clinical-case": ["Modèle PowerPoint gratuit de cas clinique en cardiologie", "Cas de réadaptation cardiaque"],
    "machine-learning-model-evaluation": ["Modèle PowerPoint gratuit sur l’apprentissage automatique", "Évaluation d’un modèle ML"],
    "independent-musician-portfolio": ["Modèle PowerPoint gratuit de portfolio de musicien", "Portfolio de musicien indépendant"],
    "product-launch-timeline-roadmap": ["Modèle PowerPoint gratuit de feuille de route de lancement produit", "Chronologie de lancement produit"],
  },
  es: {
    "precision-agriculture-business-plan": ["Plantilla PowerPoint gratis de plan de negocio de agricultura de precisión", "Plan de agricultura de precisión"],
    "regenerative-food-marketplace-pitch-deck": ["Pitch deck gratis para startup de alimentos orgánicos", "Pitch de mercado alimentario regenerativo"],
    "mobile-kitchen-company-profile": ["Plantilla PowerPoint gratis de perfil de food truck", "Perfil de cocina móvil"],
    "artisan-bakery-marketing-plan": ["Plantilla PowerPoint gratis de plan de marketing de panadería", "Plan de panadería artesanal"],
    "neighborhood-produce-market-proposal": ["Plantilla PowerPoint gratis de propuesta de mercado de productos frescos", "Propuesta de mercado vecinal"],
    "consultative-sales-strategy-report": ["Plantilla PowerPoint gratis de informe de estrategia de ventas", "Informe de venta consultiva"],
    "water-cycle-science-lesson": ["Plantilla PowerPoint gratis de clase sobre el ciclo del agua", "Clase sobre el ciclo del agua"],
    "adaptive-reuse-architecture-thesis-defense": ["Plantilla PowerPoint gratis de defensa de tesis de arquitectura", "Defensa de reutilización adaptativa"],
    "cardiac-rehabilitation-clinical-case": ["Plantilla PowerPoint gratis de caso clínico de cardiología", "Caso de rehabilitación cardíaca"],
    "machine-learning-model-evaluation": ["Plantilla PowerPoint gratis de aprendizaje automático", "Evaluación de modelos ML"],
    "independent-musician-portfolio": ["Plantilla PowerPoint gratis de portafolio de músico", "Portafolio de músico independiente"],
    "product-launch-timeline-roadmap": ["Plantilla PowerPoint gratis de hoja de ruta de lanzamiento de producto", "Cronología de lanzamiento de producto"],
  },
  ru: {
    "precision-agriculture-business-plan": ["Бесплатный шаблон бизнес-плана точного земледелия PowerPoint", "Бизнес-план точного земледелия"],
    "regenerative-food-marketplace-pitch-deck": ["Бесплатный питч-дек стартапа органических продуктов", "Питч регенеративного рынка продуктов"],
    "mobile-kitchen-company-profile": ["Бесплатный шаблон презентации фудтрака", "Профиль мобильной кухни"],
    "artisan-bakery-marketing-plan": ["Бесплатный шаблон маркетингового плана пекарни", "План ремесленной пекарни"],
    "neighborhood-produce-market-proposal": ["Бесплатный шаблон проекта продуктового рынка", "Проект районного рынка"],
    "consultative-sales-strategy-report": ["Бесплатный шаблон отчёта о стратегии продаж", "Отчёт о консультативных продажах"],
    "water-cycle-science-lesson": ["Бесплатный шаблон урока о круговороте воды", "Урок о круговороте воды"],
    "adaptive-reuse-architecture-thesis-defense": ["Бесплатный шаблон защиты диссертации по архитектуре", "Защита по адаптивному использованию"],
    "cardiac-rehabilitation-clinical-case": ["Бесплатный шаблон клинического случая по кардиологии", "Случай кардиореабилитации"],
    "machine-learning-model-evaluation": ["Бесплатный шаблон презентации о машинном обучении", "Оценка модели машинного обучения"],
    "independent-musician-portfolio": ["Бесплатный шаблон портфолио музыканта PowerPoint", "Портфолио независимого музыканта"],
    "product-launch-timeline-roadmap": ["Бесплатный шаблон дорожной карты запуска продукта", "График запуска продукта"],
  },
};

const localized20261019Round2Names: Partial<Record<Locale, Record<string, [string, string]>>> = {
  "zh-CN": {
    "repair-workshop-business-plan": ["免费维修工坊商业计划 PowerPoint 模板", "维修工坊商业计划"],
    "depot-charging-startup-pitch": ["免费车队充电创业路演 PowerPoint 模板", "车队充电创业路演"],
    "practice-dossier-consultancy-profile": ["免费咨询实践档案公司介绍 PowerPoint 模板", "咨询实践档案公司介绍"],
    "museum-audience-development-marketing-plan": ["免费博物馆观众拓展营销计划 PowerPoint 模板", "博物馆观众拓展营销计划"],
    "community-digital-access-proposal": ["免费社区数字服务提案 PowerPoint 模板", "社区数字服务提案"],
    "chance-lab-probability-lesson": ["免费概率实验室课程 PowerPoint 模板", "概率实验室课程"],
    "corpus-evaluation-linguistics-defense": ["免费语料库评估语言学答辩 PowerPoint 模板", "语料库评估语言学答辩"],
    "dermatology-follow-up-clinical-case": ["免费皮肤科随访临床病例 PowerPoint 模板", "皮肤科随访临床病例"],
    "zero-trust-access-review": ["免费零信任访问审查 PowerPoint 模板", "零信任访问审查"],
    "publication-design-portfolio": ["免费出版物设计作品集 PowerPoint 模板", "出版物设计作品集"],
    "product-sunset-migration-roadmap": ["免费产品退役迁移路线图 PowerPoint 模板", "产品退役迁移路线图"],
  },
  "zh-TW": {
    "repair-workshop-business-plan": ["免費維修工坊商業計畫 PowerPoint 範本", "維修工坊商業計畫"],
    "depot-charging-startup-pitch": ["免費車隊充電創業簡報 PowerPoint 範本", "車隊充電創業簡報"],
    "practice-dossier-consultancy-profile": ["免費顧問實務檔案公司介紹 PowerPoint 範本", "顧問實務檔案公司介紹"],
    "museum-audience-development-marketing-plan": ["免費博物館觀眾拓展行銷計畫 PowerPoint 範本", "博物館觀眾拓展行銷計畫"],
    "community-digital-access-proposal": ["免費社區數位服務提案 PowerPoint 範本", "社區數位服務提案"],
    "chance-lab-probability-lesson": ["免費機率實驗室課程 PowerPoint 範本", "機率實驗室課程"],
    "corpus-evaluation-linguistics-defense": ["免費語料庫評估語言學答辯 PowerPoint 範本", "語料庫評估語言學答辯"],
    "dermatology-follow-up-clinical-case": ["免費皮膚科追蹤臨床案例 PowerPoint 範本", "皮膚科追蹤臨床案例"],
    "zero-trust-access-review": ["免費零信任存取審查 PowerPoint 範本", "零信任存取審查"],
    "publication-design-portfolio": ["免費出版物設計作品集 PowerPoint 範本", "出版物設計作品集"],
    "product-sunset-migration-roadmap": ["免費產品退役遷移路線圖 PowerPoint 範本", "產品退役遷移路線圖"],
  },
  "ja": {
    "repair-workshop-business-plan": ["修理工房の事業計画 無料 PowerPoint テンプレート", "修理工房の事業計画"],
    "depot-charging-startup-pitch": ["車両基地充電の起業ピッチ 無料 PowerPoint テンプレート", "車両基地充電の起業ピッチ"],
    "practice-dossier-consultancy-profile": ["コンサルティング実務の会社紹介 無料 PowerPoint テンプレート", "コンサルティング実務の会社紹介"],
    "museum-audience-development-marketing-plan": ["博物館の観客開拓マーケティング計画 無料 PowerPoint テンプレート", "博物館の観客開拓マーケティング計画"],
    "community-digital-access-proposal": ["地域デジタル支援の提案 無料 PowerPoint テンプレート", "地域デジタル支援の提案"],
    "chance-lab-probability-lesson": ["確率実験の授業 無料 PowerPoint テンプレート", "確率実験の授業"],
    "corpus-evaluation-linguistics-defense": ["コーパス評価の言語学論文発表 無料 PowerPoint テンプレート", "コーパス評価の言語学論文発表"],
    "dermatology-follow-up-clinical-case": ["皮膚科フォローアップ症例 無料 PowerPoint テンプレート", "皮膚科フォローアップ症例"],
    "zero-trust-access-review": ["ゼロトラストアクセスレビュー 無料 PowerPoint テンプレート", "ゼロトラストアクセスレビュー"],
    "publication-design-portfolio": ["出版デザインのポートフォリオ 無料 PowerPoint テンプレート", "出版デザインのポートフォリオ"],
    "product-sunset-migration-roadmap": ["製品終了と移行のロードマップ 無料 PowerPoint テンプレート", "製品終了と移行のロードマップ"],
  },
  "ko": {
    "repair-workshop-business-plan": ["무료 수리 공방 사업계획 PowerPoint 템플릿", "수리 공방 사업계획"],
    "depot-charging-startup-pitch": ["무료 차고지 충전 스타트업 피치 PowerPoint 템플릿", "차고지 충전 스타트업 피치"],
    "practice-dossier-consultancy-profile": ["무료 컨설팅 실무 회사소개 PowerPoint 템플릿", "컨설팅 실무 회사소개"],
    "museum-audience-development-marketing-plan": ["무료 박물관 관객 개발 마케팅 계획 PowerPoint 템플릿", "박물관 관객 개발 마케팅 계획"],
    "community-digital-access-proposal": ["무료 지역 디지털 접근 지원 제안 PowerPoint 템플릿", "지역 디지털 접근 지원 제안"],
    "chance-lab-probability-lesson": ["무료 확률 실험 수업 PowerPoint 템플릿", "확률 실험 수업"],
    "corpus-evaluation-linguistics-defense": ["무료 말뭉치 평가 언어학 논문 발표 PowerPoint 템플릿", "말뭉치 평가 언어학 논문 발표"],
    "dermatology-follow-up-clinical-case": ["무료 피부과 추적 관찰 임상 사례 PowerPoint 템플릿", "피부과 추적 관찰 임상 사례"],
    "zero-trust-access-review": ["무료 제로 트러스트 접근 검토 PowerPoint 템플릿", "제로 트러스트 접근 검토"],
    "publication-design-portfolio": ["무료 출판 디자인 포트폴리오 PowerPoint 템플릿", "출판 디자인 포트폴리오"],
    "product-sunset-migration-roadmap": ["무료 제품 종료 및 이전 로드맵 PowerPoint 템플릿", "제품 종료 및 이전 로드맵"],
  },
  "fr": {
    "repair-workshop-business-plan": ["Modèle PowerPoint gratuit : Plan d’entreprise d’un atelier de réparation", "Plan d’entreprise d’un atelier de réparation"],
    "depot-charging-startup-pitch": ["Modèle PowerPoint gratuit : Pitch de recharge de flottes", "Pitch de recharge de flottes"],
    "practice-dossier-consultancy-profile": ["Modèle PowerPoint gratuit : Profil de cabinet de conseil", "Profil de cabinet de conseil"],
    "museum-audience-development-marketing-plan": ["Modèle PowerPoint gratuit : Plan marketing de développement des publics de musée", "Plan marketing de développement des publics de musée"],
    "community-digital-access-proposal": ["Modèle PowerPoint gratuit : Projet d’accès numérique de proximité", "Projet d’accès numérique de proximité"],
    "chance-lab-probability-lesson": ["Modèle PowerPoint gratuit : Cours de probabilités expérimentales", "Cours de probabilités expérimentales"],
    "corpus-evaluation-linguistics-defense": ["Modèle PowerPoint gratuit : Soutenance en évaluation de corpus linguistique", "Soutenance en évaluation de corpus linguistique"],
    "dermatology-follow-up-clinical-case": ["Modèle PowerPoint gratuit : Cas clinique de suivi dermatologique", "Cas clinique de suivi dermatologique"],
    "zero-trust-access-review": ["Modèle PowerPoint gratuit : Revue des accès Zero Trust", "Revue des accès Zero Trust"],
    "publication-design-portfolio": ["Modèle PowerPoint gratuit : Portfolio de design éditorial", "Portfolio de design éditorial"],
    "product-sunset-migration-roadmap": ["Modèle PowerPoint gratuit : Feuille de route de retrait et de migration produit", "Feuille de route de retrait et de migration produit"],
  },
  "es": {
    "repair-workshop-business-plan": ["Plantilla PowerPoint gratis: Plan de negocio de taller de reparación", "Plan de negocio de taller de reparación"],
    "depot-charging-startup-pitch": ["Plantilla PowerPoint gratis: Pitch de carga de flotas", "Pitch de carga de flotas"],
    "practice-dossier-consultancy-profile": ["Plantilla PowerPoint gratis: Perfil de consultoría", "Perfil de consultoría"],
    "museum-audience-development-marketing-plan": ["Plantilla PowerPoint gratis: Plan de marketing para públicos de museo", "Plan de marketing para públicos de museo"],
    "community-digital-access-proposal": ["Plantilla PowerPoint gratis: Propuesta de acceso digital comunitario", "Propuesta de acceso digital comunitario"],
    "chance-lab-probability-lesson": ["Plantilla PowerPoint gratis: Clase de experimentos de probabilidad", "Clase de experimentos de probabilidad"],
    "corpus-evaluation-linguistics-defense": ["Plantilla PowerPoint gratis: Defensa de evaluación de corpus lingüístico", "Defensa de evaluación de corpus lingüístico"],
    "dermatology-follow-up-clinical-case": ["Plantilla PowerPoint gratis: Caso clínico de seguimiento dermatológico", "Caso clínico de seguimiento dermatológico"],
    "zero-trust-access-review": ["Plantilla PowerPoint gratis: Revisión de acceso de confianza cero", "Revisión de acceso de confianza cero"],
    "publication-design-portfolio": ["Plantilla PowerPoint gratis: Portafolio de diseño editorial", "Portafolio de diseño editorial"],
    "product-sunset-migration-roadmap": ["Plantilla PowerPoint gratis: Hoja de ruta de retirada y migración de producto", "Hoja de ruta de retirada y migración de producto"],
  },
  "ru": {
    "repair-workshop-business-plan": ["Бесплатный шаблон PowerPoint: Бизнес-план ремонтной мастерской", "Бизнес-план ремонтной мастерской"],
    "depot-charging-startup-pitch": ["Бесплатный шаблон PowerPoint: Питч зарядки автопарков", "Питч зарядки автопарков"],
    "practice-dossier-consultancy-profile": ["Бесплатный шаблон PowerPoint: Профиль консалтинговой практики", "Профиль консалтинговой практики"],
    "museum-audience-development-marketing-plan": ["Бесплатный шаблон PowerPoint: Маркетинговый план развития аудитории музея", "Маркетинговый план развития аудитории музея"],
    "community-digital-access-proposal": ["Бесплатный шаблон PowerPoint: Проект цифровой доступности сообщества", "Проект цифровой доступности сообщества"],
    "chance-lab-probability-lesson": ["Бесплатный шаблон PowerPoint: Урок экспериментальной вероятности", "Урок экспериментальной вероятности"],
    "corpus-evaluation-linguistics-defense": ["Бесплатный шаблон PowerPoint: Защита по оценке лингвистического корпуса", "Защита по оценке лингвистического корпуса"],
    "dermatology-follow-up-clinical-case": ["Бесплатный шаблон PowerPoint: Клинический случай дерматологического наблюдения", "Клинический случай дерматологического наблюдения"],
    "zero-trust-access-review": ["Бесплатный шаблон PowerPoint: Обзор доступа с нулевым доверием", "Обзор доступа с нулевым доверием"],
    "publication-design-portfolio": ["Бесплатный шаблон PowerPoint: Портфолио издательского дизайна", "Портфолио издательского дизайна"],
    "product-sunset-migration-roadmap": ["Бесплатный шаблон PowerPoint: План завершения продукта и миграции", "План завершения продукта и миграции"],
  },
};

const localized20261020Names: Partial<Record<Locale, Record<string, [string, string]>>> = {
  "zh-CN": {
    "coworking-occupancy-business-plan": [
      "免费联合办公入驻率商业计划 PowerPoint 模板",
      "联合办公入驻率商业计划"
    ],
    "water-reuse-startup-pitch": [
      "免费水回用创业路演 PowerPoint 模板",
      "水回用创业路演"
    ],
    "experience-studio-company-profile": [
      "免费体验设计工作室公司介绍 PowerPoint 模板",
      "体验设计工作室公司介绍"
    ],
    "podcast-discovery-marketing-plan": [
      "免费播客发现营销计划 PowerPoint 模板",
      "播客发现营销计划"
    ],
    "school-solar-feasibility-proposal": [
      "免费学校太阳能可行性提案 PowerPoint 模板",
      "学校太阳能可行性提案"
    ],
    "channel-partner-sell-through-report": [
      "免费渠道伙伴终端销售报告 PowerPoint 模板",
      "渠道伙伴终端销售报告"
    ],
    "evidence-led-classroom-debate": [
      "免费循证课堂辩论 PowerPoint 模板",
      "循证课堂辩论"
    ],
    "comparative-religion-thesis-defense": [
      "免费比较宗教学论文答辩 PowerPoint 模板",
      "比较宗教学论文答辩"
    ],
    "sleep-assessment-clinical-case": [
      "免费睡眠评估临床病例 PowerPoint 模板",
      "睡眠评估临床病例"
    ],
    "edge-inference-deployment-brief": [
      "免费边缘推理部署简报 PowerPoint 模板",
      "边缘推理部署简报"
    ],
    "motion-storyboard-portfolio": [
      "免费动态设计分镜作品集 PowerPoint 模板",
      "动态设计分镜作品集"
    ],
    "accessibility-improvement-product-roadmap": [
      "免费无障碍改进产品路线图 PowerPoint 模板",
      "无障碍改进产品路线图"
    ]
  },
  "zh-TW": {
    "coworking-occupancy-business-plan": [
      "免費共同工作空間進駐率商業計畫 PowerPoint 範本",
      "共同工作空間進駐率商業計畫"
    ],
    "water-reuse-startup-pitch": [
      "免費水回用新創簡報 PowerPoint 範本",
      "水回用新創簡報"
    ],
    "experience-studio-company-profile": [
      "免費體驗設計工作室公司介紹 PowerPoint 範本",
      "體驗設計工作室公司介紹"
    ],
    "podcast-discovery-marketing-plan": [
      "免費播客探索行銷計畫 PowerPoint 範本",
      "播客探索行銷計畫"
    ],
    "school-solar-feasibility-proposal": [
      "免費學校太陽能可行性提案 PowerPoint 範本",
      "學校太陽能可行性提案"
    ],
    "channel-partner-sell-through-report": [
      "免費通路夥伴終端銷售報告 PowerPoint 範本",
      "通路夥伴終端銷售報告"
    ],
    "evidence-led-classroom-debate": [
      "免費循證課堂辯論 PowerPoint 範本",
      "循證課堂辯論"
    ],
    "comparative-religion-thesis-defense": [
      "免費比較宗教學論文答辯 PowerPoint 範本",
      "比較宗教學論文答辯"
    ],
    "sleep-assessment-clinical-case": [
      "免費睡眠評估臨床病例 PowerPoint 範本",
      "睡眠評估臨床病例"
    ],
    "edge-inference-deployment-brief": [
      "免費邊緣推論部署簡報 PowerPoint 範本",
      "邊緣推論部署簡報"
    ],
    "motion-storyboard-portfolio": [
      "免費動態設計分鏡作品集 PowerPoint 範本",
      "動態設計分鏡作品集"
    ],
    "accessibility-improvement-product-roadmap": [
      "免費無障礙改善產品路線圖 PowerPoint 範本",
      "無障礙改善產品路線圖"
    ]
  },
  "ja": {
    "coworking-occupancy-business-plan": [
      "コワーキング稼働率の事業計画 無料 PowerPoint テンプレート",
      "コワーキング稼働率の事業計画"
    ],
    "water-reuse-startup-pitch": [
      "水再利用スタートアップのピッチ 無料 PowerPoint テンプレート",
      "水再利用スタートアップのピッチ"
    ],
    "experience-studio-company-profile": [
      "体験設計スタジオの会社紹介 無料 PowerPoint テンプレート",
      "体験設計スタジオの会社紹介"
    ],
    "podcast-discovery-marketing-plan": [
      "ポッドキャスト発見マーケティング計画 無料 PowerPoint テンプレート",
      "ポッドキャスト発見マーケティング計画"
    ],
    "school-solar-feasibility-proposal": [
      "学校太陽光発電の実現可能性提案 無料 PowerPoint テンプレート",
      "学校太陽光発電の実現可能性提案"
    ],
    "channel-partner-sell-through-report": [
      "販売パートナー実売レポート 無料 PowerPoint テンプレート",
      "販売パートナー実売レポート"
    ],
    "evidence-led-classroom-debate": [
      "根拠に基づく教室ディベート 無料 PowerPoint テンプレート",
      "根拠に基づく教室ディベート"
    ],
    "comparative-religion-thesis-defense": [
      "比較宗教学の論文発表 無料 PowerPoint テンプレート",
      "比較宗教学の論文発表"
    ],
    "sleep-assessment-clinical-case": [
      "睡眠評価の臨床症例 無料 PowerPoint テンプレート",
      "睡眠評価の臨床症例"
    ],
    "edge-inference-deployment-brief": [
      "エッジ推論の導入概要 無料 PowerPoint テンプレート",
      "エッジ推論の導入概要"
    ],
    "motion-storyboard-portfolio": [
      "モーションデザインの絵コンテ作品集 無料 PowerPoint テンプレート",
      "モーションデザインの絵コンテ作品集"
    ],
    "accessibility-improvement-product-roadmap": [
      "アクセシビリティ改善ロードマップ 無料 PowerPoint テンプレート",
      "アクセシビリティ改善ロードマップ"
    ]
  },
  "ko": {
    "coworking-occupancy-business-plan": [
      "무료 코워킹 입주율 사업계획 PowerPoint 템플릿",
      "코워킹 입주율 사업계획"
    ],
    "water-reuse-startup-pitch": [
      "무료 물 재이용 스타트업 피치 PowerPoint 템플릿",
      "물 재이용 스타트업 피치"
    ],
    "experience-studio-company-profile": [
      "무료 경험 디자인 스튜디오 회사소개 PowerPoint 템플릿",
      "경험 디자인 스튜디오 회사소개"
    ],
    "podcast-discovery-marketing-plan": [
      "무료 팟캐스트 발견 마케팅 계획 PowerPoint 템플릿",
      "팟캐스트 발견 마케팅 계획"
    ],
    "school-solar-feasibility-proposal": [
      "무료 학교 태양광 타당성 제안 PowerPoint 템플릿",
      "학교 태양광 타당성 제안"
    ],
    "channel-partner-sell-through-report": [
      "무료 채널 파트너 실판매 보고서 PowerPoint 템플릿",
      "채널 파트너 실판매 보고서"
    ],
    "evidence-led-classroom-debate": [
      "무료 근거 중심 교실 토론 PowerPoint 템플릿",
      "근거 중심 교실 토론"
    ],
    "comparative-religion-thesis-defense": [
      "무료 비교종교학 논문 발표 PowerPoint 템플릿",
      "비교종교학 논문 발표"
    ],
    "sleep-assessment-clinical-case": [
      "무료 수면 평가 임상 사례 PowerPoint 템플릿",
      "수면 평가 임상 사례"
    ],
    "edge-inference-deployment-brief": [
      "무료 엣지 추론 배포 개요 PowerPoint 템플릿",
      "엣지 추론 배포 개요"
    ],
    "motion-storyboard-portfolio": [
      "무료 모션 디자인 스토리보드 포트폴리오 PowerPoint 템플릿",
      "모션 디자인 스토리보드 포트폴리오"
    ],
    "accessibility-improvement-product-roadmap": [
      "무료 접근성 개선 제품 로드맵 PowerPoint 템플릿",
      "접근성 개선 제품 로드맵"
    ]
  },
  "fr": {
    "coworking-occupancy-business-plan": [
      "Modèle PowerPoint gratuit : Plan d’entreprise et occupation d’un espace de coworking",
      "Plan d’entreprise et occupation d’un espace de coworking"
    ],
    "water-reuse-startup-pitch": [
      "Modèle PowerPoint gratuit : Pitch de startup de réutilisation de l’eau",
      "Pitch de startup de réutilisation de l’eau"
    ],
    "experience-studio-company-profile": [
      "Modèle PowerPoint gratuit : Profil de studio de conception d’expériences",
      "Profil de studio de conception d’expériences"
    ],
    "podcast-discovery-marketing-plan": [
      "Modèle PowerPoint gratuit : Plan marketing de découverte de podcast",
      "Plan marketing de découverte de podcast"
    ],
    "school-solar-feasibility-proposal": [
      "Modèle PowerPoint gratuit : Étude de faisabilité solaire pour une école",
      "Étude de faisabilité solaire pour une école"
    ],
    "channel-partner-sell-through-report": [
      "Modèle PowerPoint gratuit : Rapport de ventes finales des partenaires",
      "Rapport de ventes finales des partenaires"
    ],
    "evidence-led-classroom-debate": [
      "Modèle PowerPoint gratuit : Débat en classe fondé sur des preuves",
      "Débat en classe fondé sur des preuves"
    ],
    "comparative-religion-thesis-defense": [
      "Modèle PowerPoint gratuit : Soutenance en religion comparée",
      "Soutenance en religion comparée"
    ],
    "sleep-assessment-clinical-case": [
      "Modèle PowerPoint gratuit : Cas clinique d’évaluation du sommeil",
      "Cas clinique d’évaluation du sommeil"
    ],
    "edge-inference-deployment-brief": [
      "Modèle PowerPoint gratuit : Présentation du déploiement d’inférence en périphérie",
      "Présentation du déploiement d’inférence en périphérie"
    ],
    "motion-storyboard-portfolio": [
      "Modèle PowerPoint gratuit : Portfolio de storyboard en motion design",
      "Portfolio de storyboard en motion design"
    ],
    "accessibility-improvement-product-roadmap": [
      "Modèle PowerPoint gratuit : Feuille de route d’amélioration de l’accessibilité",
      "Feuille de route d’amélioration de l’accessibilité"
    ]
  },
  "es": {
    "coworking-occupancy-business-plan": [
      "Plantilla PowerPoint gratis: Plan de negocio y ocupación de coworking",
      "Plan de negocio y ocupación de coworking"
    ],
    "water-reuse-startup-pitch": [
      "Plantilla PowerPoint gratis: Pitch de startup de reutilización de agua",
      "Pitch de startup de reutilización de agua"
    ],
    "experience-studio-company-profile": [
      "Plantilla PowerPoint gratis: Perfil de estudio de diseño de experiencias",
      "Perfil de estudio de diseño de experiencias"
    ],
    "podcast-discovery-marketing-plan": [
      "Plantilla PowerPoint gratis: Plan de marketing para descubrir un pódcast",
      "Plan de marketing para descubrir un pódcast"
    ],
    "school-solar-feasibility-proposal": [
      "Plantilla PowerPoint gratis: Propuesta de viabilidad solar escolar",
      "Propuesta de viabilidad solar escolar"
    ],
    "channel-partner-sell-through-report": [
      "Plantilla PowerPoint gratis: Informe de ventas finales de socios de canal",
      "Informe de ventas finales de socios de canal"
    ],
    "evidence-led-classroom-debate": [
      "Plantilla PowerPoint gratis: Debate en clase basado en evidencias",
      "Debate en clase basado en evidencias"
    ],
    "comparative-religion-thesis-defense": [
      "Plantilla PowerPoint gratis: Defensa de tesis en religión comparada",
      "Defensa de tesis en religión comparada"
    ],
    "sleep-assessment-clinical-case": [
      "Plantilla PowerPoint gratis: Caso clínico de evaluación del sueño",
      "Caso clínico de evaluación del sueño"
    ],
    "edge-inference-deployment-brief": [
      "Plantilla PowerPoint gratis: Presentación de despliegue de inferencia en el borde",
      "Presentación de despliegue de inferencia en el borde"
    ],
    "motion-storyboard-portfolio": [
      "Plantilla PowerPoint gratis: Portafolio de guion gráfico de diseño en movimiento",
      "Portafolio de guion gráfico de diseño en movimiento"
    ],
    "accessibility-improvement-product-roadmap": [
      "Plantilla PowerPoint gratis: Hoja de ruta de mejora de accesibilidad",
      "Hoja de ruta de mejora de accesibilidad"
    ]
  },
  "ru": {
    "coworking-occupancy-business-plan": [
      "Бесплатный шаблон PowerPoint: Бизнес-план загрузки коворкинга",
      "Бизнес-план загрузки коворкинга"
    ],
    "water-reuse-startup-pitch": [
      "Бесплатный шаблон PowerPoint: Питч стартапа повторного использования воды",
      "Питч стартапа повторного использования воды"
    ],
    "experience-studio-company-profile": [
      "Бесплатный шаблон PowerPoint: Профиль студии проектирования впечатлений",
      "Профиль студии проектирования впечатлений"
    ],
    "podcast-discovery-marketing-plan": [
      "Бесплатный шаблон PowerPoint: Маркетинговый план продвижения подкаста",
      "Маркетинговый план продвижения подкаста"
    ],
    "school-solar-feasibility-proposal": [
      "Бесплатный шаблон PowerPoint: Предложение по оценке солнечной энергетики школы",
      "Предложение по оценке солнечной энергетики школы"
    ],
    "channel-partner-sell-through-report": [
      "Бесплатный шаблон PowerPoint: Отчёт о конечных продажах партнёров",
      "Отчёт о конечных продажах партнёров"
    ],
    "evidence-led-classroom-debate": [
      "Бесплатный шаблон PowerPoint: Учебные дебаты на основе доказательств",
      "Учебные дебаты на основе доказательств"
    ],
    "comparative-religion-thesis-defense": [
      "Бесплатный шаблон PowerPoint: Защита диссертации по сравнительному религиоведению",
      "Защита диссертации по сравнительному религиоведению"
    ],
    "sleep-assessment-clinical-case": [
      "Бесплатный шаблон PowerPoint: Клинический случай оценки сна",
      "Клинический случай оценки сна"
    ],
    "edge-inference-deployment-brief": [
      "Бесплатный шаблон PowerPoint: Обзор развёртывания периферийного инференса",
      "Обзор развёртывания периферийного инференса"
    ],
    "motion-storyboard-portfolio": [
      "Бесплатный шаблон PowerPoint: Портфолио раскадровки моушн-дизайна",
      "Портфолио раскадровки моушн-дизайна"
    ],
    "accessibility-improvement-product-roadmap": [
      "Бесплатный шаблон PowerPoint: Дорожная карта улучшения доступности",
      "Дорожная карта улучшения доступности"
    ]
  }
};

const localized20261021Names: Partial<Record<Locale, Record<string, [string, string]>>> = {
  "zh-CN": {
    "retail-replenishment-business-plan": [
      "免费零售补货商业计划 PowerPoint 模板",
      "零售补货商业计划"
    ],
    "data-cleanup-startup-pitch": [
      "免费数据清理创业路演 PowerPoint 模板",
      "数据清理创业路演"
    ],
    "textile-supplier-company-profile": [
      "免费纺织供应商公司简介 PowerPoint 模板",
      "纺织供应商公司简介"
    ],
    "email-lifecycle-marketing-plan": [
      "免费邮件生命周期营销计划 PowerPoint 模板",
      "邮件生命周期营销计划"
    ],
    "community-reading-lounge-proposal": [
      "免费社区阅读休息区提案 PowerPoint 模板",
      "社区阅读休息区提案"
    ],
    "renewal-cohort-sales-report": [
      "免费续约群组销售报告 PowerPoint 模板",
      "续约群组销售报告"
    ],
    "sound-investigation-lesson": [
      "免费声音探究教学计划 PowerPoint 模板",
      "声音探究教学计划"
    ],
    "industrial-labor-history-thesis-defense": [
      "免费工业劳动史论文答辩 PowerPoint 模板",
      "工业劳动史论文答辩"
    ],
    "medication-history-clinical-case": [
      "免费用药史临床病例 PowerPoint 模板",
      "用药史临床病例"
    ],
    "quantum-pilot-readiness-brief": [
      "免费量子计算试点准备简报 PowerPoint 模板",
      "量子计算试点准备简报"
    ],
    "industrial-object-design-portfolio": [
      "免费工业物件设计作品集 PowerPoint 模板",
      "工业物件设计作品集"
    ],
    "search-relevance-experiment-roadmap": [
      "免费搜索相关性实验路线图 PowerPoint 模板",
      "搜索相关性实验路线图"
    ]
  },
  "zh-TW": {
    "retail-replenishment-business-plan": [
      "免費零售補貨商業計畫 PowerPoint 範本",
      "零售補貨商業計畫"
    ],
    "data-cleanup-startup-pitch": [
      "免費資料清理新創簡報 PowerPoint 範本",
      "資料清理新創簡報"
    ],
    "textile-supplier-company-profile": [
      "免費紡織供應商公司簡介 PowerPoint 範本",
      "紡織供應商公司簡介"
    ],
    "email-lifecycle-marketing-plan": [
      "免費郵件生命週期行銷計畫 PowerPoint 範本",
      "郵件生命週期行銷計畫"
    ],
    "community-reading-lounge-proposal": [
      "免費社區閱讀休憩區提案 PowerPoint 範本",
      "社區閱讀休憩區提案"
    ],
    "renewal-cohort-sales-report": [
      "免費續約群組銷售報告 PowerPoint 範本",
      "續約群組銷售報告"
    ],
    "sound-investigation-lesson": [
      "免費聲音探究教學計畫 PowerPoint 範本",
      "聲音探究教學計畫"
    ],
    "industrial-labor-history-thesis-defense": [
      "免費工業勞動史論文答辯 PowerPoint 範本",
      "工業勞動史論文答辯"
    ],
    "medication-history-clinical-case": [
      "免費用藥史臨床病例 PowerPoint 範本",
      "用藥史臨床病例"
    ],
    "quantum-pilot-readiness-brief": [
      "免費量子運算試點準備簡報 PowerPoint 範本",
      "量子運算試點準備簡報"
    ],
    "industrial-object-design-portfolio": [
      "免費工業物件設計作品集 PowerPoint 範本",
      "工業物件設計作品集"
    ],
    "search-relevance-experiment-roadmap": [
      "免費搜尋相關性實驗路線圖 PowerPoint 範本",
      "搜尋相關性實驗路線圖"
    ]
  },
  "ja": {
    "retail-replenishment-business-plan": [
      "無料小売補充事業計画 PowerPoint テンプレート",
      "小売補充事業計画"
    ],
    "data-cleanup-startup-pitch": [
      "無料データ整理スタートアップピッチ PowerPoint テンプレート",
      "データ整理スタートアップピッチ"
    ],
    "textile-supplier-company-profile": [
      "無料繊維サプライヤー会社概要 PowerPoint テンプレート",
      "繊維サプライヤー会社概要"
    ],
    "email-lifecycle-marketing-plan": [
      "無料メールライフサイクル施策計画 PowerPoint テンプレート",
      "メールライフサイクル施策計画"
    ],
    "community-reading-lounge-proposal": [
      "無料地域読書ラウンジ提案 PowerPoint テンプレート",
      "地域読書ラウンジ提案"
    ],
    "renewal-cohort-sales-report": [
      "無料契約更新コホート営業報告 PowerPoint テンプレート",
      "契約更新コホート営業報告"
    ],
    "sound-investigation-lesson": [
      "無料音の探究授業計画 PowerPoint テンプレート",
      "音の探究授業計画"
    ],
    "industrial-labor-history-thesis-defense": [
      "無料産業労働史論文審査 PowerPoint テンプレート",
      "産業労働史論文審査"
    ],
    "medication-history-clinical-case": [
      "無料服薬歴臨床症例 PowerPoint テンプレート",
      "服薬歴臨床症例"
    ],
    "quantum-pilot-readiness-brief": [
      "無料量子計算試行準備資料 PowerPoint テンプレート",
      "量子計算試行準備資料"
    ],
    "industrial-object-design-portfolio": [
      "無料工業製品デザイン作品集 PowerPoint テンプレート",
      "工業製品デザイン作品集"
    ],
    "search-relevance-experiment-roadmap": [
      "無料検索関連性実験ロードマップ PowerPoint テンプレート",
      "検索関連性実験ロードマップ"
    ]
  },
  "ko": {
    "retail-replenishment-business-plan": [
      "무료 소매 재고 보충 사업 계획 PowerPoint 템플릿",
      "소매 재고 보충 사업 계획"
    ],
    "data-cleanup-startup-pitch": [
      "무료 데이터 정리 스타트업 피치 PowerPoint 템플릿",
      "데이터 정리 스타트업 피치"
    ],
    "textile-supplier-company-profile": [
      "무료 섬유 공급업체 회사 소개 PowerPoint 템플릿",
      "섬유 공급업체 회사 소개"
    ],
    "email-lifecycle-marketing-plan": [
      "무료 이메일 수명주기 마케팅 계획 PowerPoint 템플릿",
      "이메일 수명주기 마케팅 계획"
    ],
    "community-reading-lounge-proposal": [
      "무료 지역 독서 라운지 제안 PowerPoint 템플릿",
      "지역 독서 라운지 제안"
    ],
    "renewal-cohort-sales-report": [
      "무료 갱신 코호트 영업 보고서 PowerPoint 템플릿",
      "갱신 코호트 영업 보고서"
    ],
    "sound-investigation-lesson": [
      "무료 소리 탐구 수업 계획 PowerPoint 템플릿",
      "소리 탐구 수업 계획"
    ],
    "industrial-labor-history-thesis-defense": [
      "무료 산업 노동사 논문 심사 PowerPoint 템플릿",
      "산업 노동사 논문 심사"
    ],
    "medication-history-clinical-case": [
      "무료 복약 이력 임상 사례 PowerPoint 템플릿",
      "복약 이력 임상 사례"
    ],
    "quantum-pilot-readiness-brief": [
      "무료 양자 컴퓨팅 시범 준비 PowerPoint 템플릿",
      "양자 컴퓨팅 시범 준비"
    ],
    "industrial-object-design-portfolio": [
      "무료 산업 제품 디자인 포트폴리오 PowerPoint 템플릿",
      "산업 제품 디자인 포트폴리오"
    ],
    "search-relevance-experiment-roadmap": [
      "무료 검색 관련성 실험 로드맵 PowerPoint 템플릿",
      "검색 관련성 실험 로드맵"
    ]
  },
  "fr": {
    "retail-replenishment-business-plan": [
      "Modèle PowerPoint gratuit : Plan de réapprovisionnement du commerce",
      "Plan de réapprovisionnement du commerce"
    ],
    "data-cleanup-startup-pitch": [
      "Modèle PowerPoint gratuit : Pitch de startup de nettoyage des données",
      "Pitch de startup de nettoyage des données"
    ],
    "textile-supplier-company-profile": [
      "Modèle PowerPoint gratuit : Profil de fournisseur textile",
      "Profil de fournisseur textile"
    ],
    "email-lifecycle-marketing-plan": [
      "Modèle PowerPoint gratuit : Plan marketing du cycle de vie des e-mails",
      "Plan marketing du cycle de vie des e-mails"
    ],
    "community-reading-lounge-proposal": [
      "Modèle PowerPoint gratuit : Proposition de salon de lecture communautaire",
      "Proposition de salon de lecture communautaire"
    ],
    "renewal-cohort-sales-report": [
      "Modèle PowerPoint gratuit : Rapport commercial des cohortes de renouvellement",
      "Rapport commercial des cohortes de renouvellement"
    ],
    "sound-investigation-lesson": [
      "Modèle PowerPoint gratuit : Leçon d’investigation du son",
      "Leçon d’investigation du son"
    ],
    "industrial-labor-history-thesis-defense": [
      "Modèle PowerPoint gratuit : Soutenance en histoire du travail industriel",
      "Soutenance en histoire du travail industriel"
    ],
    "medication-history-clinical-case": [
      "Modèle PowerPoint gratuit : Cas clinique d’historique médicamenteux",
      "Cas clinique d’historique médicamenteux"
    ],
    "quantum-pilot-readiness-brief": [
      "Modèle PowerPoint gratuit : Préparation d’un pilote quantique",
      "Préparation d’un pilote quantique"
    ],
    "industrial-object-design-portfolio": [
      "Modèle PowerPoint gratuit : Portfolio de design d’objets industriels",
      "Portfolio de design d’objets industriels"
    ],
    "search-relevance-experiment-roadmap": [
      "Modèle PowerPoint gratuit : Feuille de route des expériences de pertinence de recherche",
      "Feuille de route des expériences de pertinence de recherche"
    ]
  },
  "es": {
    "retail-replenishment-business-plan": [
      "Plantilla PowerPoint gratis: Plan de reposición minorista",
      "Plan de reposición minorista"
    ],
    "data-cleanup-startup-pitch": [
      "Plantilla PowerPoint gratis: Pitch de startup de limpieza de datos",
      "Pitch de startup de limpieza de datos"
    ],
    "textile-supplier-company-profile": [
      "Plantilla PowerPoint gratis: Perfil de proveedor textil",
      "Perfil de proveedor textil"
    ],
    "email-lifecycle-marketing-plan": [
      "Plantilla PowerPoint gratis: Plan de marketing del ciclo de vida del correo",
      "Plan de marketing del ciclo de vida del correo"
    ],
    "community-reading-lounge-proposal": [
      "Plantilla PowerPoint gratis: Propuesta de sala de lectura comunitaria",
      "Propuesta de sala de lectura comunitaria"
    ],
    "renewal-cohort-sales-report": [
      "Plantilla PowerPoint gratis: Informe de ventas por cohortes de renovación",
      "Informe de ventas por cohortes de renovación"
    ],
    "sound-investigation-lesson": [
      "Plantilla PowerPoint gratis: Lección de investigación del sonido",
      "Lección de investigación del sonido"
    ],
    "industrial-labor-history-thesis-defense": [
      "Plantilla PowerPoint gratis: Defensa de tesis de historia laboral industrial",
      "Defensa de tesis de historia laboral industrial"
    ],
    "medication-history-clinical-case": [
      "Plantilla PowerPoint gratis: Caso clínico de historial de medicación",
      "Caso clínico de historial de medicación"
    ],
    "quantum-pilot-readiness-brief": [
      "Plantilla PowerPoint gratis: Preparación de piloto cuántico",
      "Preparación de piloto cuántico"
    ],
    "industrial-object-design-portfolio": [
      "Plantilla PowerPoint gratis: Portafolio de diseño de objetos industriales",
      "Portafolio de diseño de objetos industriales"
    ],
    "search-relevance-experiment-roadmap": [
      "Plantilla PowerPoint gratis: Hoja de ruta de experimentos de relevancia de búsqueda",
      "Hoja de ruta de experimentos de relevancia de búsqueda"
    ]
  },
  "ru": {
    "retail-replenishment-business-plan": [
      "Бесплатный шаблон PowerPoint: План пополнения розничных запасов",
      "План пополнения розничных запасов"
    ],
    "data-cleanup-startup-pitch": [
      "Бесплатный шаблон PowerPoint: Питч стартапа по очистке данных",
      "Питч стартапа по очистке данных"
    ],
    "textile-supplier-company-profile": [
      "Бесплатный шаблон PowerPoint: Профиль поставщика текстиля",
      "Профиль поставщика текстиля"
    ],
    "email-lifecycle-marketing-plan": [
      "Бесплатный шаблон PowerPoint: План маркетинга жизненного цикла писем",
      "План маркетинга жизненного цикла писем"
    ],
    "community-reading-lounge-proposal": [
      "Бесплатный шаблон PowerPoint: Предложение общественного читального зала",
      "Предложение общественного читального зала"
    ],
    "renewal-cohort-sales-report": [
      "Бесплатный шаблон PowerPoint: Отчёт о продажах по когортам продления",
      "Отчёт о продажах по когортам продления"
    ],
    "sound-investigation-lesson": [
      "Бесплатный шаблон PowerPoint: Урок исследования звука",
      "Урок исследования звука"
    ],
    "industrial-labor-history-thesis-defense": [
      "Бесплатный шаблон PowerPoint: Защита диссертации по истории промышленного труда",
      "Защита диссертации по истории промышленного труда"
    ],
    "medication-history-clinical-case": [
      "Бесплатный шаблон PowerPoint: Клинический случай лекарственного анамнеза",
      "Клинический случай лекарственного анамнеза"
    ],
    "quantum-pilot-readiness-brief": [
      "Бесплатный шаблон PowerPoint: Подготовка квантового пилота",
      "Подготовка квантового пилота"
    ],
    "industrial-object-design-portfolio": [
      "Бесплатный шаблон PowerPoint: Портфолио промышленного дизайна предметов",
      "Портфолио промышленного дизайна предметов"
    ],
    "search-relevance-experiment-roadmap": [
      "Бесплатный шаблон PowerPoint: План экспериментов по релевантности поиска",
      "План экспериментов по релевантности поиска"
    ]
  }
};

const localized20261113Names: Partial<Record<Locale, Record<string, [string, string]>>> = {
  "zh-CN": { "classroom-feedback-study-defense": ["免费课堂反馈研究答辩 PowerPoint 模板", "课堂反馈研究答辩"] },
  "zh-TW": { "classroom-feedback-study-defense": ["免費課堂回饋研究答辯 PowerPoint 範本", "課堂回饋研究答辯"] },
  ja: { "classroom-feedback-study-defense": ["無料の授業フィードバック研究発表 PowerPoint テンプレート", "授業フィードバック研究発表"] },
  ko: { "classroom-feedback-study-defense": ["무료 수업 피드백 연구 발표 PowerPoint 템플릿", "수업 피드백 연구 발표"] },
  fr: { "classroom-feedback-study-defense": ["Modèle PowerPoint gratuit de soutenance sur le feedback en classe", "Étude du feedback en classe"] },
  es: { "classroom-feedback-study-defense": ["Plantilla PowerPoint gratis de defensa sobre la retroalimentación en clase", "Estudio de retroalimentación en clase"] },
  ru: { "classroom-feedback-study-defense": ["Бесплатный шаблон PowerPoint: защита исследования обратной связи в классе", "Исследование обратной связи"] },
};

const localized20261112Names: Partial<Record<Locale, Record<string, [string, string]>>> = {
  "zh-CN": { "source-check-studio-lesson": ["免费来源核查课堂 PowerPoint 模板", "来源核查课堂"] },
  "zh-TW": { "source-check-studio-lesson": ["免費來源查核課堂 PowerPoint 範本", "來源查核課堂"] },
  ja: { "source-check-studio-lesson": ["無料の情報源チェック授業 PowerPoint テンプレート", "情報源チェック授業"] },
  ko: { "source-check-studio-lesson": ["무료 정보 출처 확인 수업 PowerPoint 템플릿", "정보 출처 확인 수업"] },
  fr: { "source-check-studio-lesson": ["Modèle PowerPoint gratuit de leçon sur la vérification des sources", "Atelier de vérification des sources"] },
  es: { "source-check-studio-lesson": ["Plantilla PowerPoint gratis para comprobar fuentes en clase", "Clase de verificación de fuentes"] },
  ru: { "source-check-studio-lesson": ["Бесплатный шаблон PowerPoint: урок проверки источников", "Урок проверки источников"] },
};

const localized20261110Names: Partial<Record<Locale, Record<string, [string, string]>>> = {
  "zh-CN": { "forecast-sensitivity-sales-report": ["免费销售预测敏感性报告 PowerPoint 模板", "销售预测敏感性报告"] },
  "zh-TW": { "forecast-sensitivity-sales-report": ["免費銷售預測敏感度報告 PowerPoint 範本", "銷售預測敏感度報告"] },
  ja: { "forecast-sensitivity-sales-report": ["無料の売上予測感度分析レポート PowerPoint テンプレート", "売上予測感度分析レポート"] },
  ko: { "forecast-sensitivity-sales-report": ["무료 매출 예측 민감도 보고서 PowerPoint 템플릿", "매출 예측 민감도 보고서"] },
  fr: { "forecast-sensitivity-sales-report": ["Modèle PowerPoint gratuit de rapport de sensibilité des prévisions de ventes", "Rapport de sensibilité des prévisions"] },
  es: { "forecast-sensitivity-sales-report": ["Plantilla PowerPoint gratis de sensibilidad de previsiones de ventas", "Informe de sensibilidad de ventas"] },
  ru: { "forecast-sensitivity-sales-report": ["Бесплатный шаблон PowerPoint: анализ чувствительности прогноза продаж", "Анализ прогноза продаж"] },
};

const localized20261127Names: Partial<Record<Locale, Record<string, [string, string]>>> = {
  "zh-CN": {
    "laundromat-operating-business-plan": ["免费自助洗衣店运营计划 PowerPoint 模板", "自助洗衣店运营计划"],
    "education-enrollment-marketing-plan": ["免费教育招生营销计划 PowerPoint 模板", "教育招生营销计划"],
    "role-succession-project-proposal": ["免费关键岗位接任项目提案 PowerPoint 模板", "关键岗位接任项目提案"],
    "scale-drawing-geometry-lesson": ["免费比例图几何课 PowerPoint 模板", "比例图几何课"],
    "vision-referral-case-review": ["免费视力转诊病例复盘 PowerPoint 模板", "视力转诊病例复盘"],
    "gallery-lighting-design-portfolio": ["免费展厅灯光设计作品集 PowerPoint 模板", "展厅灯光设计作品集"],
  },
  "zh-TW": {
    "laundromat-operating-business-plan": ["免費自助洗衣店營運計畫 PowerPoint 範本", "自助洗衣店營運計畫"],
    "education-enrollment-marketing-plan": ["免費教育招生行銷計畫 PowerPoint 範本", "教育招生行銷計畫"],
    "role-succession-project-proposal": ["免費關鍵職務接任專案提案 PowerPoint 範本", "關鍵職務接任專案提案"],
    "scale-drawing-geometry-lesson": ["免費比例圖幾何課 PowerPoint 範本", "比例圖幾何課"],
    "vision-referral-case-review": ["免費視力轉介病例檢討 PowerPoint 範本", "視力轉介病例檢討"],
    "gallery-lighting-design-portfolio": ["免費展廳燈光設計作品集 PowerPoint 範本", "展廳燈光設計作品集"],
  },
  "ja": {
    "laundromat-operating-business-plan": ["無料のコインランドリー事業運営計画 PowerPoint テンプレート", "コインランドリー事業運営計画"],
    "education-enrollment-marketing-plan": ["無料の教育プログラム募集計画 PowerPoint テンプレート", "教育プログラム募集計画"],
    "role-succession-project-proposal": ["無料の重要業務の後継者育成プロジェクト提案 PowerPoint テンプレート", "重要業務の後継者育成プロジェクト提案"],
    "scale-drawing-geometry-lesson": ["無料の縮尺図の幾何学授業 PowerPoint テンプレート", "縮尺図の幾何学授業"],
    "vision-referral-case-review": ["無料の視覚に関する紹介症例のレビュー PowerPoint テンプレート", "視覚に関する紹介症例のレビュー"],
    "gallery-lighting-design-portfolio": ["無料の展示照明デザインのポートフォリオ PowerPoint テンプレート", "展示照明デザインのポートフォリオ"],
  },
  "ko": {
    "laundromat-operating-business-plan": ["무료 셀프 세탁소 운영 사업 계획 PowerPoint 템플릿", "셀프 세탁소 운영 사업 계획"],
    "education-enrollment-marketing-plan": ["무료 교육 과정 등록 마케팅 계획 PowerPoint 템플릿", "교육 과정 등록 마케팅 계획"],
    "role-succession-project-proposal": ["무료 핵심 직무 승계 프로젝트 제안 PowerPoint 템플릿", "핵심 직무 승계 프로젝트 제안"],
    "scale-drawing-geometry-lesson": ["무료 축척 도면 기하 수업 PowerPoint 템플릿", "축척 도면 기하 수업"],
    "vision-referral-case-review": ["무료 시력 관련 의뢰 사례 검토 PowerPoint 템플릿", "시력 관련 의뢰 사례 검토"],
    "gallery-lighting-design-portfolio": ["무료 전시장 조명 디자인 포트폴리오 PowerPoint 템플릿", "전시장 조명 디자인 포트폴리오"],
  },
  "fr": {
    "laundromat-operating-business-plan": ["Modèle PowerPoint gratuit – Plan d’exploitation d’une laverie", "Plan d’exploitation d’une laverie"],
    "education-enrollment-marketing-plan": ["Modèle PowerPoint gratuit – Plan marketing pour les inscriptions", "Plan marketing pour les inscriptions"],
    "role-succession-project-proposal": ["Modèle PowerPoint gratuit – Proposition de projet de succession", "Proposition de projet de succession"],
    "scale-drawing-geometry-lesson": ["Modèle PowerPoint gratuit – Cours de géométrie sur les dessins à l’échelle", "Cours de géométrie sur les dessins à l’échelle"],
    "vision-referral-case-review": ["Modèle PowerPoint gratuit – Revue d’un dossier d’orientation ophtalmologique", "Revue d’un dossier d’orientation ophtalmologique"],
    "gallery-lighting-design-portfolio": ["Modèle PowerPoint gratuit – Portfolio d’éclairage de galerie", "Portfolio d’éclairage de galerie"],
  },
  "es": {
    "laundromat-operating-business-plan": ["Plantilla PowerPoint gratis de Plan operativo de una lavandería autoservicio", "Plan operativo de una lavandería autoservicio"],
    "education-enrollment-marketing-plan": ["Plantilla PowerPoint gratis de Plan de marketing para matrículas", "Plan de marketing para matrículas"],
    "role-succession-project-proposal": ["Plantilla PowerPoint gratis de Propuesta de proyecto de sucesión de puestos", "Propuesta de proyecto de sucesión de puestos"],
    "scale-drawing-geometry-lesson": ["Plantilla PowerPoint gratis de Lección de geometría sobre dibujos a escala", "Lección de geometría sobre dibujos a escala"],
    "vision-referral-case-review": ["Plantilla PowerPoint gratis de Revisión de un caso de derivación oftalmológica", "Revisión de un caso de derivación oftalmológica"],
    "gallery-lighting-design-portfolio": ["Plantilla PowerPoint gratis de Portafolio de iluminación de galerías", "Portafolio de iluminación de galerías"],
  },
  "ru": {
    "laundromat-operating-business-plan": ["Бесплатный шаблон PowerPoint – Операционный план прачечной самообслуживания", "Операционный план прачечной самообслуживания"],
    "education-enrollment-marketing-plan": ["Бесплатный шаблон PowerPoint – Маркетинговый план набора учащихся", "Маркетинговый план набора учащихся"],
    "role-succession-project-proposal": ["Бесплатный шаблон PowerPoint – Проект подготовки преемника на ключевую роль", "Проект подготовки преемника на ключевую роль"],
    "scale-drawing-geometry-lesson": ["Бесплатный шаблон PowerPoint – Урок геометрии о масштабных чертежах", "Урок геометрии о масштабных чертежах"],
    "vision-referral-case-review": ["Бесплатный шаблон PowerPoint – Разбор случая направления к офтальмологу", "Разбор случая направления к офтальмологу"],
    "gallery-lighting-design-portfolio": ["Бесплатный шаблон PowerPoint – Портфолио светового дизайна галереи", "Портфолио светового дизайна галереи"],
  },
};

const localized20261128Names: Partial<Record<Locale, Record<string, [string, string]>>> = {
  "zh-CN": {
    "coffee-roastery-business-plan": ["免费咖啡烘焙工坊商业计划 PowerPoint 模板", "咖啡烘焙工坊商业计划"],
    "music-practice-app-pitch-deck": ["免费音乐练习应用融资路演 PowerPoint 模板", "音乐练习应用融资路演"],
    "volunteer-referral-marketing-plan": ["免费志愿者推荐招募营销计划 PowerPoint 模板", "志愿者推荐招募营销计划"],
    "reusable-packaging-pilot-proposal": ["免费可重复使用包装试点提案 PowerPoint 模板", "可重复使用包装试点提案"],
    "buyer-win-loss-sales-report": ["免费买家访谈赢单与丢单分析报告 PowerPoint 模板", "买家访谈赢单与丢单分析报告"],
    "heat-transfer-investigation-lesson": ["免费热传递探究课 PowerPoint 模板", "热传递探究课"],
    "document-intake-routing-ai-brief": ["免费AI 文档分流方案 PowerPoint 模板", "AI 文档分流方案"],
  },
  "zh-TW": {
    "coffee-roastery-business-plan": ["免費咖啡烘焙工坊商業計畫 PowerPoint 範本", "咖啡烘焙工坊商業計畫"],
    "music-practice-app-pitch-deck": ["免費音樂練習應用程式募資簡報 PowerPoint 範本", "音樂練習應用程式募資簡報"],
    "volunteer-referral-marketing-plan": ["免費志工推薦招募行銷計畫 PowerPoint 範本", "志工推薦招募行銷計畫"],
    "reusable-packaging-pilot-proposal": ["免費可重複使用包裝試辦提案 PowerPoint 範本", "可重複使用包裝試辦提案"],
    "buyer-win-loss-sales-report": ["免費買家訪談成交與失單分析報告 PowerPoint 範本", "買家訪談成交與失單分析報告"],
    "heat-transfer-investigation-lesson": ["免費熱傳遞探究課 PowerPoint 範本", "熱傳遞探究課"],
    "document-intake-routing-ai-brief": ["免費AI 文件分流方案 PowerPoint 範本", "AI 文件分流方案"],
  },
  "ja": {
    "coffee-roastery-business-plan": ["無料のコーヒー焙煎所の事業計画 PowerPoint テンプレート", "コーヒー焙煎所の事業計画"],
    "music-practice-app-pitch-deck": ["無料の音楽練習アプリの資金調達ピッチ PowerPoint テンプレート", "音楽練習アプリの資金調達ピッチ"],
    "volunteer-referral-marketing-plan": ["無料のボランティア紹介キャンペーン計画 PowerPoint テンプレート", "ボランティア紹介キャンペーン計画"],
    "reusable-packaging-pilot-proposal": ["無料の再使用可能な容器の実証提案 PowerPoint テンプレート", "再使用可能な容器の実証提案"],
    "buyer-win-loss-sales-report": ["無料の買い手インタビューによる受注・失注分析 PowerPoint テンプレート", "買い手インタビューによる受注・失注分析"],
    "heat-transfer-investigation-lesson": ["無料の熱移動の探究授業 PowerPoint テンプレート", "熱移動の探究授業"],
    "document-intake-routing-ai-brief": ["無料のAIによる受信文書の振り分け計画 PowerPoint テンプレート", "AIによる受信文書の振り分け計画"],
  },
  "ko": {
    "coffee-roastery-business-plan": ["무료 커피 로스터리 사업 계획 PowerPoint 템플릿", "커피 로스터리 사업 계획"],
    "music-practice-app-pitch-deck": ["무료 음악 연습 앱 투자 제안서 PowerPoint 템플릿", "음악 연습 앱 투자 제안서"],
    "volunteer-referral-marketing-plan": ["무료 자원봉사자 추천 모집 마케팅 계획 PowerPoint 템플릿", "자원봉사자 추천 모집 마케팅 계획"],
    "reusable-packaging-pilot-proposal": ["무료 다회용 포장재 시범사업 제안서 PowerPoint 템플릿", "다회용 포장재 시범사업 제안서"],
    "buyer-win-loss-sales-report": ["무료 구매자 인터뷰 기반 수주·실주 분석 보고서 PowerPoint 템플릿", "구매자 인터뷰 기반 수주·실주 분석 보고서"],
    "heat-transfer-investigation-lesson": ["무료 열전달 탐구 수업 PowerPoint 템플릿", "열전달 탐구 수업"],
    "document-intake-routing-ai-brief": ["무료 AI 문서 분류 및 배정 계획 PowerPoint 템플릿", "AI 문서 분류 및 배정 계획"],
  },
  "fr": {
    "coffee-roastery-business-plan": ["Modèle PowerPoint gratuit – Plan d’affaires d’un atelier de torréfaction", "Plan d’affaires d’un atelier de torréfaction"],
    "music-practice-app-pitch-deck": ["Modèle PowerPoint gratuit – Pitch d’une application de pratique musicale", "Pitch d’une application de pratique musicale"],
    "volunteer-referral-marketing-plan": ["Modèle PowerPoint gratuit – Plan de recrutement de bénévoles par recommandation", "Plan de recrutement de bénévoles par recommandation"],
    "reusable-packaging-pilot-proposal": ["Modèle PowerPoint gratuit – Proposition de pilote d’emballages réutilisables", "Proposition de pilote d’emballages réutilisables"],
    "buyer-win-loss-sales-report": ["Modèle PowerPoint gratuit – Rapport des ventes gagnées et perdues selon les acheteurs", "Rapport des ventes gagnées et perdues selon les acheteurs"],
    "heat-transfer-investigation-lesson": ["Modèle PowerPoint gratuit – Séance d’investigation sur les transferts thermiques", "Séance d’investigation sur les transferts thermiques"],
    "document-intake-routing-ai-brief": ["Modèle PowerPoint gratuit – Projet de routage des documents entrants par IA", "Projet de routage des documents entrants par IA"],
  },
  "es": {
    "coffee-roastery-business-plan": ["Plantilla PowerPoint gratis – Plan de negocio de una tostadora de café", "Plan de negocio de una tostadora de café"],
    "music-practice-app-pitch-deck": ["Plantilla PowerPoint gratis – Pitch de una aplicación de práctica musical", "Pitch de una aplicación de práctica musical"],
    "volunteer-referral-marketing-plan": ["Plantilla PowerPoint gratis – Plan de captación de voluntariado por recomendación", "Plan de captación de voluntariado por recomendación"],
    "reusable-packaging-pilot-proposal": ["Plantilla PowerPoint gratis – Propuesta de piloto de envases reutilizables", "Propuesta de piloto de envases reutilizables"],
    "buyer-win-loss-sales-report": ["Plantilla PowerPoint gratis – Informe de ventas ganadas y perdidas según los compradores", "Informe de ventas ganadas y perdidas según los compradores"],
    "heat-transfer-investigation-lesson": ["Plantilla PowerPoint gratis – Lección de investigación sobre la transferencia de calor", "Lección de investigación sobre la transferencia de calor"],
    "document-intake-routing-ai-brief": ["Plantilla PowerPoint gratis – Proyecto de clasificación y derivación de documentos con IA", "Proyecto de clasificación y derivación de documentos con IA"],
  },
  "ru": {
    "coffee-roastery-business-plan": ["Бесплатный шаблон PowerPoint – Бизнес-план кофейной обжарочной", "Бизнес-план кофейной обжарочной"],
    "music-practice-app-pitch-deck": ["Бесплатный шаблон PowerPoint – Презентация приложения для музыкальных занятий", "Презентация приложения для музыкальных занятий"],
    "volunteer-referral-marketing-plan": ["Бесплатный шаблон PowerPoint – План привлечения волонтёров по рекомендациям", "План привлечения волонтёров по рекомендациям"],
    "reusable-packaging-pilot-proposal": ["Бесплатный шаблон PowerPoint – Предложение по пилоту многоразовой упаковки", "Предложение по пилоту многоразовой упаковки"],
    "buyer-win-loss-sales-report": ["Бесплатный шаблон PowerPoint – Отчёт о выигранных и проигранных сделках по интервью с покупателями", "Отчёт о выигранных и проигранных сделках по интервью с покупателями"],
    "heat-transfer-investigation-lesson": ["Бесплатный шаблон PowerPoint – Исследовательский урок о теплопередаче", "Исследовательский урок о теплопередаче"],
    "document-intake-routing-ai-brief": ["Бесплатный шаблон PowerPoint – Проект маршрутизации входящих документов с помощью ИИ", "Проект маршрутизации входящих документов с помощью ИИ"],
  },
};

const localized20261129Names: Partial<Record<Locale, Record<string, [string, string]>>> = {
  "zh-CN": {
    "pet-grooming-capacity-business-plan": ["免费宠物美容店预约产能商业计划 PowerPoint 模板", "宠物美容店预约产能商业计划"],
    "warehouse-counting-robotics-pitch-deck": ["免费仓库盘点机器人融资路演 PowerPoint 模板", "仓库盘点机器人融资路演"],
    "commercial-cleaning-company-profile": ["免费商用清洁服务公司介绍 PowerPoint 模板", "商用清洁服务公司介绍"],
    "independent-book-launch-marketing-plan": ["免费独立出版图书上市营销计划 PowerPoint 模板", "独立出版图书上市营销计划"],
    "rain-garden-pilot-project-proposal": ["免费雨水花园试点项目提案 PowerPoint 模板", "雨水花园试点项目提案"],
    "sales-returns-impact-report": ["免费销售退货影响报告 PowerPoint 模板", "销售退货影响报告"],
    "equivalent-fractions-number-line-lesson": ["免费等值分数数轴课 PowerPoint 模板", "等值分数数轴课"],
    "acoustic-panel-materials-thesis-defense": ["免费吸声板材料论文答辩 PowerPoint 模板", "吸声板材料论文答辩"],
    "voice-clinic-case-conference": ["免费嗓音门诊病例讨论 PowerPoint 模板", "嗓音门诊病例讨论"],
    "building-leak-sensor-iot-brief": ["免费楼宇漏水传感器物联网简报 PowerPoint 模板", "楼宇漏水传感器物联网简报"],
    "type-specimen-design-portfolio": ["免费字体设计样张作品集 PowerPoint 模板", "字体设计样张作品集"],
    "product-localization-rollout-roadmap": ["免费产品本地化发布路线图 PowerPoint 模板", "产品本地化发布路线图"],
  },
  "zh-TW": {
    "pet-grooming-capacity-business-plan": ["免費宠物美容店預約產能商業計畫 PowerPoint 範本", "宠物美容店預約產能商業計畫"],
    "warehouse-counting-robotics-pitch-deck": ["免費倉庫盤點機器人募資簡報 PowerPoint 範本", "倉庫盤點機器人募資簡報"],
    "commercial-cleaning-company-profile": ["免費商用清潔服務公司簡介 PowerPoint 範本", "商用清潔服務公司簡介"],
    "independent-book-launch-marketing-plan": ["免費獨立出版圖書上市行銷計畫 PowerPoint 範本", "獨立出版圖書上市行銷計畫"],
    "rain-garden-pilot-project-proposal": ["免費雨水花園試辦計畫提案 PowerPoint 範本", "雨水花園試辦計畫提案"],
    "sales-returns-impact-report": ["免費銷售退貨影響報告 PowerPoint 範本", "銷售退貨影響報告"],
    "equivalent-fractions-number-line-lesson": ["免費等值分數數線課 PowerPoint 範本", "等值分數數線課"],
    "acoustic-panel-materials-thesis-defense": ["免費吸音板材料論文口試 PowerPoint 範本", "吸音板材料論文口試"],
    "voice-clinic-case-conference": ["免費嗓音門診病例討論 PowerPoint 範本", "嗓音門診病例討論"],
    "building-leak-sensor-iot-brief": ["免費建築漏水感測器物聯網簡報 PowerPoint 範本", "建築漏水感測器物聯網簡報"],
    "type-specimen-design-portfolio": ["免費字型設計樣張作品集 PowerPoint 範本", "字型設計樣張作品集"],
    "product-localization-rollout-roadmap": ["免費產品在地化發布路線圖 PowerPoint 範本", "產品在地化發布路線圖"],
  },
  "ja": {
    "pet-grooming-capacity-business-plan": ["無料のペットサロンの予約枠と事業計画 PowerPoint テンプレート", "ペットサロンの予約枠と事業計画"],
    "warehouse-counting-robotics-pitch-deck": ["無料の倉庫棚卸ロボットの資金調達ピッチ PowerPoint テンプレート", "倉庫棚卸ロボットの資金調達ピッチ"],
    "commercial-cleaning-company-profile": ["無料の法人向け清掃会社のサービス紹介 PowerPoint テンプレート", "法人向け清掃会社のサービス紹介"],
    "independent-book-launch-marketing-plan": ["無料の独立系出版社の新刊販促計画 PowerPoint テンプレート", "独立系出版社の新刊販促計画"],
    "rain-garden-pilot-project-proposal": ["無料の雨庭の実証プロジェクト提案 PowerPoint テンプレート", "雨庭の実証プロジェクト提案"],
    "sales-returns-impact-report": ["無料の返品による売上への影響レポート PowerPoint テンプレート", "返品による売上への影響レポート"],
    "equivalent-fractions-number-line-lesson": ["無料の数直線で学ぶ同値分数 PowerPoint テンプレート", "数直線で学ぶ同値分数"],
    "acoustic-panel-materials-thesis-defense": ["無料の吸音パネル材料の論文発表 PowerPoint テンプレート", "吸音パネル材料の論文発表"],
    "voice-clinic-case-conference": ["無料の音声外来の症例検討会 PowerPoint テンプレート", "音声外来の症例検討会"],
    "building-leak-sensor-iot-brief": ["無料の建物の漏水センサー IoT 概要 PowerPoint テンプレート", "建物の漏水センサー IoT 概要"],
    "type-specimen-design-portfolio": ["無料の書体見本のデザインポートフォリオ PowerPoint テンプレート", "書体見本のデザインポートフォリオ"],
    "product-localization-rollout-roadmap": ["無料の製品ローカライズ展開ロードマップ PowerPoint テンプレート", "製品ローカライズ展開ロードマップ"],
  },
  "ko": {
    "pet-grooming-capacity-business-plan": ["무료 반려동물 미용실 예약 운영 사업 계획 PowerPoint 템플릿", "반려동물 미용실 예약 운영 사업 계획"],
    "warehouse-counting-robotics-pitch-deck": ["무료 창고 재고 실사 로봇 투자 제안서 PowerPoint 템플릿", "창고 재고 실사 로봇 투자 제안서"],
    "commercial-cleaning-company-profile": ["무료 상업용 청소 서비스 회사 소개 PowerPoint 템플릿", "상업용 청소 서비스 회사 소개"],
    "independent-book-launch-marketing-plan": ["무료 독립 출판 도서 출시 마케팅 계획 PowerPoint 템플릿", "독립 출판 도서 출시 마케팅 계획"],
    "rain-garden-pilot-project-proposal": ["무료 빗물정원 시범사업 제안서 PowerPoint 템플릿", "빗물정원 시범사업 제안서"],
    "sales-returns-impact-report": ["무료 판매 반품 영향 보고서 PowerPoint 템플릿", "판매 반품 영향 보고서"],
    "equivalent-fractions-number-line-lesson": ["무료 수직선으로 배우는 동치분수 수업 PowerPoint 템플릿", "수직선으로 배우는 동치분수 수업"],
    "acoustic-panel-materials-thesis-defense": ["무료 흡음 패널 소재 학위논문 발표 PowerPoint 템플릿", "흡음 패널 소재 학위논문 발표"],
    "voice-clinic-case-conference": ["무료 음성 클리닉 사례 회의 PowerPoint 템플릿", "음성 클리닉 사례 회의"],
    "building-leak-sensor-iot-brief": ["무료 건물 누수 센서 IoT 브리핑 PowerPoint 템플릿", "건물 누수 센서 IoT 브리핑"],
    "type-specimen-design-portfolio": ["무료 서체 견본 디자인 포트폴리오 PowerPoint 템플릿", "서체 견본 디자인 포트폴리오"],
    "product-localization-rollout-roadmap": ["무료 제품 현지화 출시 로드맵 PowerPoint 템플릿", "제품 현지화 출시 로드맵"],
  },
  "fr": {
    "pet-grooming-capacity-business-plan": ["Modèle PowerPoint gratuit – Plan d’affaires d’un salon de toilettage", "Plan d’affaires d’un salon de toilettage"],
    "warehouse-counting-robotics-pitch-deck": ["Modèle PowerPoint gratuit – Pitch pour un robot d’inventaire en entrepôt", "Pitch pour un robot d’inventaire en entrepôt"],
    "commercial-cleaning-company-profile": ["Modèle PowerPoint gratuit – Présentation d’une entreprise de nettoyage professionnel", "Présentation d’une entreprise de nettoyage professionnel"],
    "independent-book-launch-marketing-plan": ["Modèle PowerPoint gratuit – Plan marketing pour le lancement d’un livre indépendant", "Plan marketing pour le lancement d’un livre indépendant"],
    "rain-garden-pilot-project-proposal": ["Modèle PowerPoint gratuit – Proposition de projet pilote de jardin de pluie", "Proposition de projet pilote de jardin de pluie"],
    "sales-returns-impact-report": ["Modèle PowerPoint gratuit – Rapport sur l’impact des retours sur les ventes", "Rapport sur l’impact des retours sur les ventes"],
    "equivalent-fractions-number-line-lesson": ["Modèle PowerPoint gratuit – Leçon sur les fractions équivalentes sur une droite graduée", "Leçon sur les fractions équivalentes sur une droite graduée"],
    "acoustic-panel-materials-thesis-defense": ["Modèle PowerPoint gratuit – Soutenance sur les matériaux de panneaux acoustiques", "Soutenance sur les matériaux de panneaux acoustiques"],
    "voice-clinic-case-conference": ["Modèle PowerPoint gratuit – Discussion de cas en clinique de la voix", "Discussion de cas en clinique de la voix"],
    "building-leak-sensor-iot-brief": ["Modèle PowerPoint gratuit – Présentation IoT sur les capteurs de fuite du bâtiment", "Présentation IoT sur les capteurs de fuite du bâtiment"],
    "type-specimen-design-portfolio": ["Modèle PowerPoint gratuit – Portfolio de spécimens typographiques", "Portfolio de spécimens typographiques"],
    "product-localization-rollout-roadmap": ["Modèle PowerPoint gratuit – Feuille de route du déploiement localisé d’un produit", "Feuille de route du déploiement localisé d’un produit"],
  },
  "es": {
    "pet-grooming-capacity-business-plan": ["Plantilla PowerPoint gratis – Plan de negocio de una peluquería canina", "Plan de negocio de una peluquería canina"],
    "warehouse-counting-robotics-pitch-deck": ["Plantilla PowerPoint gratis – Pitch de un robot de inventario para almacenes", "Pitch de un robot de inventario para almacenes"],
    "commercial-cleaning-company-profile": ["Plantilla PowerPoint gratis – Perfil de una empresa de limpieza comercial", "Perfil de una empresa de limpieza comercial"],
    "independent-book-launch-marketing-plan": ["Plantilla PowerPoint gratis – Plan de marketing para el lanzamiento de un libro independiente", "Plan de marketing para el lanzamiento de un libro independiente"],
    "rain-garden-pilot-project-proposal": ["Plantilla PowerPoint gratis – Propuesta de proyecto piloto de jardín de lluvia", "Propuesta de proyecto piloto de jardín de lluvia"],
    "sales-returns-impact-report": ["Plantilla PowerPoint gratis – Informe del impacto de las devoluciones sobre las ventas", "Informe del impacto de las devoluciones sobre las ventas"],
    "equivalent-fractions-number-line-lesson": ["Plantilla PowerPoint gratis – Lección de fracciones equivalentes en la recta numérica", "Lección de fracciones equivalentes en la recta numérica"],
    "acoustic-panel-materials-thesis-defense": ["Plantilla PowerPoint gratis – Defensa de tesis sobre materiales para paneles acústicos", "Defensa de tesis sobre materiales para paneles acústicos"],
    "voice-clinic-case-conference": ["Plantilla PowerPoint gratis – Discusión de caso en clínica de la voz", "Discusión de caso en clínica de la voz"],
    "building-leak-sensor-iot-brief": ["Plantilla PowerPoint gratis – Informe IoT de sensores de fugas en edificios", "Informe IoT de sensores de fugas en edificios"],
    "type-specimen-design-portfolio": ["Plantilla PowerPoint gratis – Portafolio de especímenes tipográficos", "Portafolio de especímenes tipográficos"],
    "product-localization-rollout-roadmap": ["Plantilla PowerPoint gratis – Hoja de ruta del despliegue de localización de un producto", "Hoja de ruta del despliegue de localización de un producto"],
  },
  "ru": {
    "pet-grooming-capacity-business-plan": ["Бесплатный шаблон PowerPoint – Бизнес-план салона груминга с расчётом загрузки", "Бизнес-план салона груминга с расчётом загрузки"],
    "warehouse-counting-robotics-pitch-deck": ["Бесплатный шаблон PowerPoint – Инвестиционная презентация робота для инвентаризации склада", "Инвестиционная презентация робота для инвентаризации склада"],
    "commercial-cleaning-company-profile": ["Бесплатный шаблон PowerPoint – Профиль компании по коммерческой уборке", "Профиль компании по коммерческой уборке"],
    "independent-book-launch-marketing-plan": ["Бесплатный шаблон PowerPoint – Маркетинговый план запуска книги независимого издательства", "Маркетинговый план запуска книги независимого издательства"],
    "rain-garden-pilot-project-proposal": ["Бесплатный шаблон PowerPoint – Предложение по пилотному проекту дождевого сада", "Предложение по пилотному проекту дождевого сада"],
    "sales-returns-impact-report": ["Бесплатный шаблон PowerPoint – Отчёт о влиянии возвратов на продажи", "Отчёт о влиянии возвратов на продажи"],
    "equivalent-fractions-number-line-lesson": ["Бесплатный шаблон PowerPoint – Урок об эквивалентных дробях на числовой прямой", "Урок об эквивалентных дробях на числовой прямой"],
    "acoustic-panel-materials-thesis-defense": ["Бесплатный шаблон PowerPoint – Защита диссертации о материалах акустических панелей", "Защита диссертации о материалах акустических панелей"],
    "voice-clinic-case-conference": ["Бесплатный шаблон PowerPoint – Обсуждение случая в клинике нарушений голоса", "Обсуждение случая в клинике нарушений голоса"],
    "building-leak-sensor-iot-brief": ["Бесплатный шаблон PowerPoint – Презентация IoT-датчиков протечек в здании", "Презентация IoT-датчиков протечек в здании"],
    "type-specimen-design-portfolio": ["Бесплатный шаблон PowerPoint – Портфолио образцов шрифтового дизайна", "Портфолио образцов шрифтового дизайна"],
    "product-localization-rollout-roadmap": ["Бесплатный шаблон PowerPoint – Дорожная карта выпуска локализованных версий продукта", "Дорожная карта выпуска локализованных версий продукта"],
  },
};

const localized20261130Names: Partial<Record<Locale, Record<string, [string, string]>>> = {
  "zh-CN": {
    "bike-rental-fleet-business-plan": ["免费自行车租赁车队商业计划 PowerPoint 模板", "自行车租赁车队商业计划"],
    "shelter-foster-matching-startup-pitch": ["免费动物收容所寄养匹配创业路演 PowerPoint 模板", "动物收容所寄养匹配创业路演"],
    "motor-rewinding-company-profile": ["免费电机绕组翻修公司简介 PowerPoint 模板", "电机绕组翻修公司简介"],
    "night-market-vendor-marketing-plan": ["免费夜市摊主营销计划 PowerPoint 模板", "夜市摊主营销计划"],
    "bus-stop-wayfinding-pilot-proposal": ["免费公交站导向试点提案 PowerPoint 模板", "公交站导向试点提案"],
    "sales-territory-coverage-report": ["免费销售区域覆盖报告 PowerPoint 模板", "销售区域覆盖报告"],
    "simple-circuits-investigation-lesson": ["免费简单电路探究课 PowerPoint 模板", "简单电路探究课"],
    "transit-waiting-sociology-thesis-defense": ["免费公共交通等候社会学论文答辩 PowerPoint 模板", "公共交通等候社会学论文答辩"],
    "hand-therapy-intake-clinical-case": ["免费手部康复初诊临床病例 PowerPoint 模板", "手部康复初诊临床病例"],
    "virtual-reality-orientation-pilot-brief": ["免费虚拟现实入职导览试点简报 PowerPoint 模板", "虚拟现实入职导览试点简报"],
    "botanical-field-guide-illustration-portfolio": ["免费植物野外图鉴插画作品集 PowerPoint 模板", "植物野外图鉴插画作品集"],
    "sdk-compatibility-product-roadmap": ["免费SDK 兼容性产品路线图 PowerPoint 模板", "SDK 兼容性产品路线图"],
  },
  "zh-TW": {
    "bike-rental-fleet-business-plan": ["免費自行車租賃車隊商業計畫 PowerPoint 範本", "自行車租賃車隊商業計畫"],
    "shelter-foster-matching-startup-pitch": ["免費動物收容所寄養媒合募資簡報 PowerPoint 範本", "動物收容所寄養媒合募資簡報"],
    "motor-rewinding-company-profile": ["免費馬達繞組翻修公司簡介 PowerPoint 範本", "馬達繞組翻修公司簡介"],
    "night-market-vendor-marketing-plan": ["免費夜市攤商行銷計畫 PowerPoint 範本", "夜市攤商行銷計畫"],
    "bus-stop-wayfinding-pilot-proposal": ["免費公車站導引試辦提案 PowerPoint 範本", "公車站導引試辦提案"],
    "sales-territory-coverage-report": ["免費銷售區域覆蓋報告 PowerPoint 範本", "銷售區域覆蓋報告"],
    "simple-circuits-investigation-lesson": ["免費簡易電路探究課 PowerPoint 範本", "簡易電路探究課"],
    "transit-waiting-sociology-thesis-defense": ["免費大眾運輸候車社會學論文答辯 PowerPoint 範本", "大眾運輸候車社會學論文答辯"],
    "hand-therapy-intake-clinical-case": ["免費手部復健初診臨床個案 PowerPoint 範本", "手部復健初診臨床個案"],
    "virtual-reality-orientation-pilot-brief": ["免費虛擬實境入職導覽試辦簡報 PowerPoint 範本", "虛擬實境入職導覽試辦簡報"],
    "botanical-field-guide-illustration-portfolio": ["免費植物野外圖鑑插畫作品集 PowerPoint 範本", "植物野外圖鑑插畫作品集"],
    "sdk-compatibility-product-roadmap": ["免費SDK 相容性產品路線圖 PowerPoint 範本", "SDK 相容性產品路線圖"],
  },
  "ja": {
    "bike-rental-fleet-business-plan": ["無料の自転車レンタル車両の事業計画 PowerPoint テンプレート", "自転車レンタル車両の事業計画"],
    "shelter-foster-matching-startup-pitch": ["無料の保護動物の一時預かりマッチング事業ピッチ PowerPoint テンプレート", "保護動物の一時預かりマッチング事業ピッチ"],
    "motor-rewinding-company-profile": ["無料のモーター巻き替え会社の紹介 PowerPoint テンプレート", "モーター巻き替え会社の紹介"],
    "night-market-vendor-marketing-plan": ["無料のナイトマーケット出店者の販促計画 PowerPoint テンプレート", "ナイトマーケット出店者の販促計画"],
    "bus-stop-wayfinding-pilot-proposal": ["無料のバス停案内の実証提案 PowerPoint テンプレート", "バス停案内の実証提案"],
    "sales-territory-coverage-report": ["無料の営業担当エリアの顧客カバー率レポート PowerPoint テンプレート", "営業担当エリアの顧客カバー率レポート"],
    "simple-circuits-investigation-lesson": ["無料の簡単な電気回路の探究授業 PowerPoint テンプレート", "簡単な電気回路の探究授業"],
    "transit-waiting-sociology-thesis-defense": ["無料の公共交通の待ち時間を扱う社会学の論文発表 PowerPoint テンプレート", "公共交通の待ち時間を扱う社会学の論文発表"],
    "hand-therapy-intake-clinical-case": ["無料のハンドセラピー初回面談の症例報告 PowerPoint テンプレート", "ハンドセラピー初回面談の症例報告"],
    "virtual-reality-orientation-pilot-brief": ["無料のVR 職場オリエンテーション実証の概要 PowerPoint テンプレート", "VR 職場オリエンテーション実証の概要"],
    "botanical-field-guide-illustration-portfolio": ["無料の植物フィールドガイドのイラスト作品集 PowerPoint テンプレート", "植物フィールドガイドのイラスト作品集"],
    "sdk-compatibility-product-roadmap": ["無料のSDK 互換性の製品ロードマップ PowerPoint テンプレート", "SDK 互換性の製品ロードマップ"],
  },
  "ko": {
    "bike-rental-fleet-business-plan": ["무료 자전거 대여 차량 운영 사업 계획 PowerPoint 템플릿", "자전거 대여 차량 운영 사업 계획"],
    "shelter-foster-matching-startup-pitch": ["무료 보호소 동물 임시 보호 매칭 스타트업 피치 PowerPoint 템플릿", "보호소 동물 임시 보호 매칭 스타트업 피치"],
    "motor-rewinding-company-profile": ["무료 모터 권선 수리 회사 소개 PowerPoint 템플릿", "모터 권선 수리 회사 소개"],
    "night-market-vendor-marketing-plan": ["무료 야시장 판매자 마케팅 계획 PowerPoint 템플릿", "야시장 판매자 마케팅 계획"],
    "bus-stop-wayfinding-pilot-proposal": ["무료 버스 정류장 길찾기 시범 사업 제안 PowerPoint 템플릿", "버스 정류장 길찾기 시범 사업 제안"],
    "sales-territory-coverage-report": ["무료 영업 구역 고객 접촉 현황 보고서 PowerPoint 템플릿", "영업 구역 고객 접촉 현황 보고서"],
    "simple-circuits-investigation-lesson": ["무료 간단한 전기 회로 탐구 수업 PowerPoint 템플릿", "간단한 전기 회로 탐구 수업"],
    "transit-waiting-sociology-thesis-defense": ["무료 대중교통 대기 경험 사회학 논문 심사 PowerPoint 템플릿", "대중교통 대기 경험 사회학 논문 심사"],
    "hand-therapy-intake-clinical-case": ["무료 손 재활 초기 상담 임상 사례 PowerPoint 템플릿", "손 재활 초기 상담 임상 사례"],
    "virtual-reality-orientation-pilot-brief": ["무료 가상현실 신입 직원 안내 시범 운영 브리핑 PowerPoint 템플릿", "가상현실 신입 직원 안내 시범 운영 브리핑"],
    "botanical-field-guide-illustration-portfolio": ["무료 식물 현장 도감 일러스트 포트폴리오 PowerPoint 템플릿", "식물 현장 도감 일러스트 포트폴리오"],
    "sdk-compatibility-product-roadmap": ["무료 SDK 호환성 제품 로드맵 PowerPoint 템플릿", "SDK 호환성 제품 로드맵"],
  },
  "fr": {
    "bike-rental-fleet-business-plan": ["Modèle PowerPoint gratuit – Business plan pour un parc de vélos de location", "Business plan pour un parc de vélos de location"],
    "shelter-foster-matching-startup-pitch": ["Modèle PowerPoint gratuit – Pitch de mise en relation pour l’accueil temporaire en refuge", "Pitch de mise en relation pour l’accueil temporaire en refuge"],
    "motor-rewinding-company-profile": ["Modèle PowerPoint gratuit – Présentation d’une entreprise de rebobinage de moteurs", "Présentation d’une entreprise de rebobinage de moteurs"],
    "night-market-vendor-marketing-plan": ["Modèle PowerPoint gratuit – Plan marketing des exposants d’un marché nocturne", "Plan marketing des exposants d’un marché nocturne"],
    "bus-stop-wayfinding-pilot-proposal": ["Modèle PowerPoint gratuit – Proposition pilote de signalétique aux arrêts de bus", "Proposition pilote de signalétique aux arrêts de bus"],
    "sales-territory-coverage-report": ["Modèle PowerPoint gratuit – Rapport de couverture d’un territoire commercial", "Rapport de couverture d’un territoire commercial"],
    "simple-circuits-investigation-lesson": ["Modèle PowerPoint gratuit – Leçon d’exploration des circuits simples", "Leçon d’exploration des circuits simples"],
    "transit-waiting-sociology-thesis-defense": ["Modèle PowerPoint gratuit – Soutenance de sociologie sur l’attente dans les transports", "Soutenance de sociologie sur l’attente dans les transports"],
    "hand-therapy-intake-clinical-case": ["Modèle PowerPoint gratuit – Cas clinique de bilan initial en rééducation de la main", "Cas clinique de bilan initial en rééducation de la main"],
    "virtual-reality-orientation-pilot-brief": ["Modèle PowerPoint gratuit – Présentation d’un pilote d’accueil en réalité virtuelle", "Présentation d’un pilote d’accueil en réalité virtuelle"],
    "botanical-field-guide-illustration-portfolio": ["Modèle PowerPoint gratuit – Portfolio d’illustrations pour un guide botanique", "Portfolio d’illustrations pour un guide botanique"],
    "sdk-compatibility-product-roadmap": ["Modèle PowerPoint gratuit – Feuille de route de compatibilité des SDK", "Feuille de route de compatibilité des SDK"],
  },
  "es": {
    "bike-rental-fleet-business-plan": ["Plantilla PowerPoint gratis – Plan de negocio para una flota de bicicletas de alquiler", "Plan de negocio para una flota de bicicletas de alquiler"],
    "shelter-foster-matching-startup-pitch": ["Plantilla PowerPoint gratis – Pitch de una startup de acogida temporal para refugios", "Pitch de una startup de acogida temporal para refugios"],
    "motor-rewinding-company-profile": ["Plantilla PowerPoint gratis – Perfil de una empresa de rebobinado de motores", "Perfil de una empresa de rebobinado de motores"],
    "night-market-vendor-marketing-plan": ["Plantilla PowerPoint gratis – Plan de marketing para vendedores de un mercado nocturno", "Plan de marketing para vendedores de un mercado nocturno"],
    "bus-stop-wayfinding-pilot-proposal": ["Plantilla PowerPoint gratis – Propuesta piloto de señalización para paradas de autobús", "Propuesta piloto de señalización para paradas de autobús"],
    "sales-territory-coverage-report": ["Plantilla PowerPoint gratis – Informe de cobertura de territorios de ventas", "Informe de cobertura de territorios de ventas"],
    "simple-circuits-investigation-lesson": ["Plantilla PowerPoint gratis – Lección de investigación de circuitos sencillos", "Lección de investigación de circuitos sencillos"],
    "transit-waiting-sociology-thesis-defense": ["Plantilla PowerPoint gratis – Defensa de tesis de sociología sobre la espera en el transporte público", "Defensa de tesis de sociología sobre la espera en el transporte público"],
    "hand-therapy-intake-clinical-case": ["Plantilla PowerPoint gratis – Caso clínico de evaluación inicial en terapia de mano", "Caso clínico de evaluación inicial en terapia de mano"],
    "virtual-reality-orientation-pilot-brief": ["Plantilla PowerPoint gratis – Informe piloto de orientación en realidad virtual", "Informe piloto de orientación en realidad virtual"],
    "botanical-field-guide-illustration-portfolio": ["Plantilla PowerPoint gratis – Portafolio de ilustraciones para una guía botánica de campo", "Portafolio de ilustraciones para una guía botánica de campo"],
    "sdk-compatibility-product-roadmap": ["Plantilla PowerPoint gratis – Hoja de ruta de compatibilidad de SDK", "Hoja de ruta de compatibilidad de SDK"],
  },
  "ru": {
    "bike-rental-fleet-business-plan": ["Бесплатный шаблон PowerPoint – Бизнес-план проката велосипедов", "Бизнес-план проката велосипедов"],
    "shelter-foster-matching-startup-pitch": ["Бесплатный шаблон PowerPoint – Презентация стартапа по подбору передержки для приютов", "Презентация стартапа по подбору передержки для приютов"],
    "motor-rewinding-company-profile": ["Бесплатный шаблон PowerPoint – Профиль компании по перемотке электродвигателей", "Профиль компании по перемотке электродвигателей"],
    "night-market-vendor-marketing-plan": ["Бесплатный шаблон PowerPoint – Маркетинговый план для продавцов ночного рынка", "Маркетинговый план для продавцов ночного рынка"],
    "bus-stop-wayfinding-pilot-proposal": ["Бесплатный шаблон PowerPoint – Предложение по навигации к автобусным остановкам", "Предложение по навигации к автобусным остановкам"],
    "sales-territory-coverage-report": ["Бесплатный шаблон PowerPoint – Отчёт об охвате клиентов на территории продаж", "Отчёт об охвате клиентов на территории продаж"],
    "simple-circuits-investigation-lesson": ["Бесплатный шаблон PowerPoint – Урок по изучению простых электрических цепей", "Урок по изучению простых электрических цепей"],
    "transit-waiting-sociology-thesis-defense": ["Бесплатный шаблон PowerPoint – Защита диссертации по социологии ожидания транспорта", "Защита диссертации по социологии ожидания транспорта"],
    "hand-therapy-intake-clinical-case": ["Бесплатный шаблон PowerPoint – Клинический разбор первичного приёма по реабилитации кисти", "Клинический разбор первичного приёма по реабилитации кисти"],
    "virtual-reality-orientation-pilot-brief": ["Бесплатный шаблон PowerPoint – Обзор пилотной программы адаптации в виртуальной реальности", "Обзор пилотной программы адаптации в виртуальной реальности"],
    "botanical-field-guide-illustration-portfolio": ["Бесплатный шаблон PowerPoint – Портфолио иллюстраций для полевого определителя растений", "Портфолио иллюстраций для полевого определителя растений"],
    "sdk-compatibility-product-roadmap": ["Бесплатный шаблон PowerPoint – Дорожная карта совместимости SDK", "Дорожная карта совместимости SDK"],
  },
};

const localized20261201Names: Partial<Record<Locale, Record<string, [string, string]>>> = {
  "zh-CN": {
    "self-storage-occupancy-business-plan": ["免费自助仓储出租率商业计划 PowerPoint 模板", "自助仓储出租率商业计划"],
    "equipment-service-dispatch-startup-pitch": ["免费设备维修调度创业路演 PowerPoint 模板", "设备维修调度创业路演"],
    "audio-post-production-company-profile": ["免费音频后期制作公司介绍 PowerPoint 模板", "音频后期制作公司介绍"],
    "community-theater-ticket-marketing-plan": ["免费社区剧场售票营销计划 PowerPoint 模板", "社区剧场售票营销计划"],
    "archive-digitization-pilot-project-proposal": ["免费档案数字化试点提案 PowerPoint 模板", "档案数字化试点提案"],
    "quote-to-order-sales-report": ["免费报价转订单销售报告 PowerPoint 模板", "报价转订单销售报告"],
    "soil-drainage-investigation-lesson": ["免费土壤排水探究课 PowerPoint 模板", "土壤排水探究课"],
    "night-noise-mapping-thesis-defense": ["免费夜间噪声制图论文答辩 PowerPoint 模板", "夜间噪声制图论文答辩"],
    "dental-visit-handoff-clinical-case": ["免费牙科就诊交接病例讨论 PowerPoint 模板", "牙科就诊交接病例讨论"],
    "satellite-imagery-change-detection-brief": ["免费卫星影像变化检测简报 PowerPoint 模板", "卫星影像变化检测简报"],
    "folding-carton-packaging-design-portfolio": ["免费折叠纸盒包装设计作品集 PowerPoint 模板", "折叠纸盒包装设计作品集"],
    "developer-documentation-product-roadmap": ["免费开发者文档产品路线图 PowerPoint 模板", "开发者文档产品路线图"],
  },
  "zh-TW": {
    "self-storage-occupancy-business-plan": ["免費自助倉儲出租率商業計畫 PowerPoint 範本", "自助倉儲出租率商業計畫"],
    "equipment-service-dispatch-startup-pitch": ["免費設備維修派工新創簡報 PowerPoint 範本", "設備維修派工新創簡報"],
    "audio-post-production-company-profile": ["免費音訊後製公司簡介 PowerPoint 範本", "音訊後製公司簡介"],
    "community-theater-ticket-marketing-plan": ["免費社區劇場售票行銷計畫 PowerPoint 範本", "社區劇場售票行銷計畫"],
    "archive-digitization-pilot-project-proposal": ["免費檔案數位化試辦提案 PowerPoint 範本", "檔案數位化試辦提案"],
    "quote-to-order-sales-report": ["免費報價轉訂單銷售報告 PowerPoint 範本", "報價轉訂單銷售報告"],
    "soil-drainage-investigation-lesson": ["免費土壤排水探究課 PowerPoint 範本", "土壤排水探究課"],
    "night-noise-mapping-thesis-defense": ["免費夜間噪音製圖論文口試 PowerPoint 範本", "夜間噪音製圖論文口試"],
    "dental-visit-handoff-clinical-case": ["免費牙科就診交接病例討論 PowerPoint 範本", "牙科就診交接病例討論"],
    "satellite-imagery-change-detection-brief": ["免費衛星影像變遷偵測簡報 PowerPoint 範本", "衛星影像變遷偵測簡報"],
    "folding-carton-packaging-design-portfolio": ["免費折疊紙盒包裝設計作品集 PowerPoint 範本", "折疊紙盒包裝設計作品集"],
    "developer-documentation-product-roadmap": ["免費開發者文件產品路線圖 PowerPoint 範本", "開發者文件產品路線圖"],
  },
  "ja": {
    "self-storage-occupancy-business-plan": ["無料 PowerPoint テンプレート｜セルフストレージの稼働率事業計画", "セルフストレージの稼働率事業計画"],
    "equipment-service-dispatch-startup-pitch": ["無料 PowerPoint テンプレート｜設備保守の配車スタートアップピッチ", "設備保守の配車スタートアップピッチ"],
    "audio-post-production-company-profile": ["無料 PowerPoint テンプレート｜音声ポストプロダクション会社案内", "音声ポストプロダクション会社案内"],
    "community-theater-ticket-marketing-plan": ["無料 PowerPoint テンプレート｜地域劇場のチケット販促計画", "地域劇場のチケット販促計画"],
    "archive-digitization-pilot-project-proposal": ["無料 PowerPoint テンプレート｜アーカイブ電子化の試行提案", "アーカイブ電子化の試行提案"],
    "quote-to-order-sales-report": ["無料 PowerPoint テンプレート｜見積から受注までの営業レポート", "見積から受注までの営業レポート"],
    "soil-drainage-investigation-lesson": ["無料 PowerPoint テンプレート｜土壌の水はけを調べる授業", "土壌の水はけを調べる授業"],
    "night-noise-mapping-thesis-defense": ["無料 PowerPoint テンプレート｜夜間騒音の地図化に関する論文審査", "夜間騒音の地図化に関する論文審査"],
    "dental-visit-handoff-clinical-case": ["無料 PowerPoint テンプレート｜歯科受診時の引き継ぎ症例検討", "歯科受診時の引き継ぎ症例検討"],
    "satellite-imagery-change-detection-brief": ["無料 PowerPoint テンプレート｜衛星画像の変化検出ブリーフ", "衛星画像の変化検出ブリーフ"],
    "folding-carton-packaging-design-portfolio": ["無料 PowerPoint テンプレート｜折りたたみ紙箱の包装デザイン作品集", "折りたたみ紙箱の包装デザイン作品集"],
    "developer-documentation-product-roadmap": ["無料 PowerPoint テンプレート｜開発者向けドキュメントのロードマップ", "開発者向けドキュメントのロードマップ"],
  },
  "ko": {
    "self-storage-occupancy-business-plan": ["무료 PowerPoint 템플릿 · 셀프 스토리지 임대율 사업계획", "셀프 스토리지 임대율 사업계획"],
    "equipment-service-dispatch-startup-pitch": ["무료 PowerPoint 템플릿 · 장비 정비 배차 스타트업 피치덱", "장비 정비 배차 스타트업 피치덱"],
    "audio-post-production-company-profile": ["무료 PowerPoint 템플릿 · 오디오 후반 제작 회사 소개", "오디오 후반 제작 회사 소개"],
    "community-theater-ticket-marketing-plan": ["무료 PowerPoint 템플릿 · 지역 극장 티켓 마케팅 계획", "지역 극장 티켓 마케팅 계획"],
    "archive-digitization-pilot-project-proposal": ["무료 PowerPoint 템플릿 · 기록물 디지털화 시범 사업 제안", "기록물 디지털화 시범 사업 제안"],
    "quote-to-order-sales-report": ["무료 PowerPoint 템플릿 · 견적 대비 수주 영업 보고서", "견적 대비 수주 영업 보고서"],
    "soil-drainage-investigation-lesson": ["무료 PowerPoint 템플릿 · 토양 배수 탐구 수업", "토양 배수 탐구 수업"],
    "night-noise-mapping-thesis-defense": ["무료 PowerPoint 템플릿 · 야간 소음 매핑 논문 발표", "야간 소음 매핑 논문 발표"],
    "dental-visit-handoff-clinical-case": ["무료 PowerPoint 템플릿 · 치과 진료 인계 사례", "치과 진료 인계 사례"],
    "satellite-imagery-change-detection-brief": ["무료 PowerPoint 템플릿 · 위성 영상 변화 탐지 기술 요약", "위성 영상 변화 탐지 기술 요약"],
    "folding-carton-packaging-design-portfolio": ["무료 PowerPoint 템플릿 · 접이식 종이 상자 패키지 포트폴리오", "접이식 종이 상자 패키지 포트폴리오"],
    "developer-documentation-product-roadmap": ["무료 PowerPoint 템플릿 · 개발자 문서 제품 로드맵", "개발자 문서 제품 로드맵"],
  },
  "fr": {
    "self-storage-occupancy-business-plan": ["Modèle PowerPoint gratuit · Plan d’affaires d’un site de self-stockage", "Plan d’affaires d’un site de self-stockage"],
    "equipment-service-dispatch-startup-pitch": ["Modèle PowerPoint gratuit · Pitch de startup pour l’affectation des équipes de maintenance", "Pitch de startup pour l’affectation des équipes de maintenance"],
    "audio-post-production-company-profile": ["Modèle PowerPoint gratuit · Présentation d’un studio de postproduction audio", "Présentation d’un studio de postproduction audio"],
    "community-theater-ticket-marketing-plan": ["Modèle PowerPoint gratuit · Plan marketing billetterie pour un théâtre local", "Plan marketing billetterie pour un théâtre local"],
    "archive-digitization-pilot-project-proposal": ["Modèle PowerPoint gratuit · Proposition pilote de numérisation d’archives", "Proposition pilote de numérisation d’archives"],
    "quote-to-order-sales-report": ["Modèle PowerPoint gratuit · Rapport de conversion des devis en commandes", "Rapport de conversion des devis en commandes"],
    "soil-drainage-investigation-lesson": ["Modèle PowerPoint gratuit · Leçon d’investigation sur le drainage des sols", "Leçon d’investigation sur le drainage des sols"],
    "night-noise-mapping-thesis-defense": ["Modèle PowerPoint gratuit · Soutenance sur la cartographie du bruit nocturne", "Soutenance sur la cartographie du bruit nocturne"],
    "dental-visit-handoff-clinical-case": ["Modèle PowerPoint gratuit · Cas clinique de transmission en cabinet dentaire", "Cas clinique de transmission en cabinet dentaire"],
    "satellite-imagery-change-detection-brief": ["Modèle PowerPoint gratuit · Note technique sur la détection de changements par satellite", "Note technique sur la détection de changements par satellite"],
    "folding-carton-packaging-design-portfolio": ["Modèle PowerPoint gratuit · Portfolio de design d’emballages en carton pliant", "Portfolio de design d’emballages en carton pliant"],
    "developer-documentation-product-roadmap": ["Modèle PowerPoint gratuit · Feuille de route de la documentation développeur", "Feuille de route de la documentation développeur"],
  },
  "es": {
    "self-storage-occupancy-business-plan": ["Plantilla PowerPoint gratis · Plan de negocio de ocupación de trasteros", "Plan de negocio de ocupación de trasteros"],
    "equipment-service-dispatch-startup-pitch": ["Plantilla PowerPoint gratis · Pitch de startup para la asignación de técnicos de mantenimiento", "Pitch de startup para la asignación de técnicos de mantenimiento"],
    "audio-post-production-company-profile": ["Plantilla PowerPoint gratis · Perfil de un estudio de posproducción de audio", "Perfil de un estudio de posproducción de audio"],
    "community-theater-ticket-marketing-plan": ["Plantilla PowerPoint gratis · Plan de marketing de entradas para teatro comunitario", "Plan de marketing de entradas para teatro comunitario"],
    "archive-digitization-pilot-project-proposal": ["Plantilla PowerPoint gratis · Propuesta piloto de digitalización de archivos", "Propuesta piloto de digitalización de archivos"],
    "quote-to-order-sales-report": ["Plantilla PowerPoint gratis · Informe de conversión de cotizaciones en pedidos", "Informe de conversión de cotizaciones en pedidos"],
    "soil-drainage-investigation-lesson": ["Plantilla PowerPoint gratis · Lección de investigación sobre el drenaje del suelo", "Lección de investigación sobre el drenaje del suelo"],
    "night-noise-mapping-thesis-defense": ["Plantilla PowerPoint gratis · Defensa de tesis sobre mapas de ruido nocturno", "Defensa de tesis sobre mapas de ruido nocturno"],
    "dental-visit-handoff-clinical-case": ["Plantilla PowerPoint gratis · Caso clínico sobre el traspaso de información dental", "Caso clínico sobre el traspaso de información dental"],
    "satellite-imagery-change-detection-brief": ["Plantilla PowerPoint gratis · Informe técnico de detección de cambios en imágenes satelitales", "Informe técnico de detección de cambios en imágenes satelitales"],
    "folding-carton-packaging-design-portfolio": ["Plantilla PowerPoint gratis · Portafolio de diseño de envases de cartón plegable", "Portafolio de diseño de envases de cartón plegable"],
    "developer-documentation-product-roadmap": ["Plantilla PowerPoint gratis · Hoja de ruta de documentación para desarrolladores", "Hoja de ruta de documentación para desarrolladores"],
  },
  "ru": {
    "self-storage-occupancy-business-plan": ["Бесплатный шаблон PowerPoint · Бизнес-план заполняемости складов индивидуального хранения", "Бизнес-план заполняемости складов индивидуального хранения"],
    "equipment-service-dispatch-startup-pitch": ["Бесплатный шаблон PowerPoint · Питч стартапа по диспетчеризации выездного ремонта", "Питч стартапа по диспетчеризации выездного ремонта"],
    "audio-post-production-company-profile": ["Бесплатный шаблон PowerPoint · Профиль студии звукового постпродакшена", "Профиль студии звукового постпродакшена"],
    "community-theater-ticket-marketing-plan": ["Бесплатный шаблон PowerPoint · План продвижения билетов местного театра", "План продвижения билетов местного театра"],
    "archive-digitization-pilot-project-proposal": ["Бесплатный шаблон PowerPoint · Предложение пилотного проекта по оцифровке архива", "Предложение пилотного проекта по оцифровке архива"],
    "quote-to-order-sales-report": ["Бесплатный шаблон PowerPoint · Отчёт о конверсии коммерческих предложений в заказы", "Отчёт о конверсии коммерческих предложений в заказы"],
    "soil-drainage-investigation-lesson": ["Бесплатный шаблон PowerPoint · Урок-исследование дренажа почвы", "Урок-исследование дренажа почвы"],
    "night-noise-mapping-thesis-defense": ["Бесплатный шаблон PowerPoint · Защита диссертации о картировании ночного шума", "Защита диссертации о картировании ночного шума"],
    "dental-visit-handoff-clinical-case": ["Бесплатный шаблон PowerPoint · Клинический разбор передачи сведений о стоматологическом приёме", "Клинический разбор передачи сведений о стоматологическом приёме"],
    "satellite-imagery-change-detection-brief": ["Бесплатный шаблон PowerPoint · Обзор выявления изменений на спутниковых снимках", "Обзор выявления изменений на спутниковых снимках"],
    "folding-carton-packaging-design-portfolio": ["Бесплатный шаблон PowerPoint · Портфолио дизайна складной картонной упаковки", "Портфолио дизайна складной картонной упаковки"],
    "developer-documentation-product-roadmap": ["Бесплатный шаблон PowerPoint · Дорожная карта документации для разработчиков", "Дорожная карта документации для разработчиков"],
  },
};

const localized20261202Names: Partial<Record<Locale, Record<string, [string, string]>>> = {
  "zh-CN": {
    "furniture-rental-startup-pitch": [
      "免费家具租赁创业路演 PowerPoint 模板",
      "家具租赁创业路演"
    ],
    "rainfall-turbidity-thesis-defense": [
      "免费雨后水体浊度研究答辩 PowerPoint 模板",
      "雨后水体浊度研究答辩"
    ]
  },
  "zh-TW": {
    "furniture-rental-startup-pitch": [
      "免費家具租賃創業簡報 PowerPoint 範本",
      "家具租賃創業簡報"
    ],
    "rainfall-turbidity-thesis-defense": [
      "免費雨後水體濁度研究答辯 PowerPoint 範本",
      "雨後水體濁度研究答辯"
    ]
  },
  "ja": {
    "furniture-rental-startup-pitch": [
      "家具レンタル事業のピッチ · PowerPoint",
      "家具レンタル事業のピッチ"
    ],
    "rainfall-turbidity-thesis-defense": [
      "降雨後の濁度研究の論文審査 · PowerPoint",
      "降雨後の濁度研究の論文審査"
    ]
  },
  "ko": {
    "furniture-rental-startup-pitch": [
      "가구 대여 창업 피치 · PowerPoint",
      "가구 대여 창업 피치"
    ],
    "rainfall-turbidity-thesis-defense": [
      "강우 후 탁도 연구 논문 심사 · PowerPoint",
      "강우 후 탁도 연구 논문 심사"
    ]
  },
  "fr": {
    "furniture-rental-startup-pitch": [
      "Présentation de startup de location de meubles · PowerPoint",
      "Présentation de startup de location de meubles"
    ],
    "rainfall-turbidity-thesis-defense": [
      "Soutenance sur la turbidité après la pluie · PowerPoint",
      "Soutenance sur la turbidité après la pluie"
    ]
  },
  "es": {
    "furniture-rental-startup-pitch": [
      "Presentación de startup de alquiler de muebles · PowerPoint",
      "Presentación de startup de alquiler de muebles"
    ],
    "rainfall-turbidity-thesis-defense": [
      "Defensa sobre turbidez tras la lluvia · PowerPoint",
      "Defensa sobre turbidez tras la lluvia"
    ]
  },
  "ru": {
    "furniture-rental-startup-pitch": [
      "Презентация стартапа по аренде мебели · PowerPoint",
      "Презентация стартапа по аренде мебели"
    ],
    "rainfall-turbidity-thesis-defense": [
      "Защита исследования мутности воды после дождя · PowerPoint",
      "Защита исследования мутности воды после дождя"
    ]
  }
};

const localized20261206Names: Partial<Record<Locale, Record<string, [string, string]>>> = {
  "zh-CN": {
    "florist-subscription-business-plan": [
      "免费花店订阅业务计划 PowerPoint 模板",
      "花店订阅业务计划"
    ],
    "library-card-signup-marketing-plan": [
      "免费图书馆办证营销计划 PowerPoint 模板",
      "图书馆办证营销计划"
    ],
    "community-compost-dropoff-proposal": [
      "免费社区堆肥投放试点提案 PowerPoint 模板",
      "社区堆肥投放试点提案"
    ],
    "workspace-permissions-rollout-roadmap": [
      "免费工作区权限上线路线图 PowerPoint 模板",
      "工作区权限上线路线图"
    ]
  },
  "zh-TW": {
    "florist-subscription-business-plan": [
      "免費花店訂閱營運計畫 PowerPoint 範本",
      "花店訂閱營運計畫"
    ],
    "library-card-signup-marketing-plan": [
      "免費圖書館辦證行銷計畫 PowerPoint 範本",
      "圖書館辦證行銷計畫"
    ],
    "community-compost-dropoff-proposal": [
      "免費社區堆肥收集試辦提案 PowerPoint 範本",
      "社區堆肥收集試辦提案"
    ],
    "workspace-permissions-rollout-roadmap": [
      "免費工作區權限推出路線圖 PowerPoint 範本",
      "工作區權限推出路線圖"
    ]
  },
  "ja": {
    "florist-subscription-business-plan": [
      "花店の定期購入事業計画の無料 PowerPoint テンプレート",
      "花店の定期購入事業計画"
    ],
    "library-card-signup-marketing-plan": [
      "図書館カード登録の広報計画の無料 PowerPoint テンプレート",
      "図書館カード登録の広報計画"
    ],
    "community-compost-dropoff-proposal": [
      "地域の生ごみ回収拠点の提案の無料 PowerPoint テンプレート",
      "地域の生ごみ回収拠点の提案"
    ],
    "workspace-permissions-rollout-roadmap": [
      "ワークスペース権限の展開ロードマップの無料 PowerPoint テンプレート",
      "ワークスペース権限の展開ロードマップ"
    ]
  },
  "ko": {
    "florist-subscription-business-plan": [
      "꽃집 구독 사업 계획 무료 PowerPoint 템플릿",
      "꽃집 구독 사업 계획"
    ],
    "library-card-signup-marketing-plan": [
      "도서관 카드 가입 마케팅 계획 무료 PowerPoint 템플릿",
      "도서관 카드 가입 마케팅 계획"
    ],
    "community-compost-dropoff-proposal": [
      "지역 퇴비 수거 거점 제안 무료 PowerPoint 템플릿",
      "지역 퇴비 수거 거점 제안"
    ],
    "workspace-permissions-rollout-roadmap": [
      "워크스페이스 권한 출시 로드맵 무료 PowerPoint 템플릿",
      "워크스페이스 권한 출시 로드맵"
    ]
  },
  "fr": {
    "florist-subscription-business-plan": [
      "Plan d’affaires pour un abonnement floral · modèle PowerPoint gratuit",
      "Plan d’affaires pour un abonnement floral"
    ],
    "library-card-signup-marketing-plan": [
      "Plan marketing pour les inscriptions à la bibliothèque · modèle PowerPoint gratuit",
      "Plan marketing pour les inscriptions à la bibliothèque"
    ],
    "community-compost-dropoff-proposal": [
      "Projet de point de collecte de compost · modèle PowerPoint gratuit",
      "Projet de point de collecte de compost"
    ],
    "workspace-permissions-rollout-roadmap": [
      "Feuille de route du déploiement des droits d’accès · modèle PowerPoint gratuit",
      "Feuille de route du déploiement des droits d’accès"
    ]
  },
  "es": {
    "florist-subscription-business-plan": [
      "Plan de negocio para una suscripción floral · plantilla gratuita de PowerPoint",
      "Plan de negocio para una suscripción floral"
    ],
    "library-card-signup-marketing-plan": [
      "Plan de marketing para el carné de biblioteca · plantilla gratuita de PowerPoint",
      "Plan de marketing para el carné de biblioteca"
    ],
    "community-compost-dropoff-proposal": [
      "Propuesta de recogida comunitaria de residuos orgánicos · plantilla gratuita de PowerPoint",
      "Propuesta de recogida comunitaria de residuos orgánicos"
    ],
    "workspace-permissions-rollout-roadmap": [
      "Hoja de ruta para desplegar permisos del espacio de trabajo · plantilla gratuita de PowerPoint",
      "Hoja de ruta para desplegar permisos del espacio de trabajo"
    ]
  },
  "ru": {
    "florist-subscription-business-plan": [
      "Бизнес-план цветочной подписки · бесплатный шаблон PowerPoint",
      "Бизнес-план цветочной подписки"
    ],
    "library-card-signup-marketing-plan": [
      "План продвижения читательского билета · бесплатный шаблон PowerPoint",
      "План продвижения читательского билета"
    ],
    "community-compost-dropoff-proposal": [
      "Проект пункта сбора отходов для компоста · бесплатный шаблон PowerPoint",
      "Проект пункта сбора отходов для компоста"
    ],
    "workspace-permissions-rollout-roadmap": [
      "Дорожная карта внедрения прав доступа · бесплатный шаблон PowerPoint",
      "Дорожная карта внедрения прав доступа"
    ]
  }
};

const localized20261205Names: Partial<Record<Locale, Record<string, [string, string]>>> = {
  "zh-CN": {
    "museum-offline-caption-kiosk-proposal": [
      "免费博物馆字幕终端提案 PowerPoint 模板",
      "博物馆字幕终端提案"
    ],
    "bus-stop-shade-thesis-defense": [
      "免费公交站遮阴研究答辩 PowerPoint 模板",
      "公交站遮阴研究答辩"
    ]
  },
  "zh-TW": {
    "museum-offline-caption-kiosk-proposal": [
      "免費博物館字幕終端提案 PowerPoint 範本",
      "博物館字幕終端提案"
    ],
    "bus-stop-shade-thesis-defense": [
      "免費公車站遮蔭研究答辯 PowerPoint 範本",
      "公車站遮蔭研究答辯"
    ]
  },
  "ja": {
    "museum-offline-caption-kiosk-proposal": [
      "博物館の字幕端末提案の無料 PowerPoint テンプレート",
      "博物館の字幕端末提案"
    ],
    "bus-stop-shade-thesis-defense": [
      "バス停の日陰調査の論文審査向け無料 PowerPoint テンプレート",
      "バス停の日陰調査の論文審査"
    ]
  },
  "ko": {
    "museum-offline-caption-kiosk-proposal": [
      "박물관 자막 키오스크 제안 무료 PowerPoint 템플릿",
      "박물관 자막 키오스크 제안"
    ],
    "bus-stop-shade-thesis-defense": [
      "버스 정류장 그늘 연구 논문 심사 무료 PowerPoint 템플릿",
      "버스 정류장 그늘 연구 논문 심사"
    ]
  },
  "fr": {
    "museum-offline-caption-kiosk-proposal": [
      "Modèle PowerPoint gratuit de proposition de borne de sous-titrage au musée",
      "Proposition de borne de sous-titrage au musée"
    ],
    "bus-stop-shade-thesis-defense": [
      "Modèle PowerPoint gratuit de soutenance sur l’ombre aux arrêts de bus",
      "Soutenance sur l’ombre aux arrêts de bus"
    ]
  },
  "es": {
    "museum-offline-caption-kiosk-proposal": [
      "Plantilla PowerPoint gratuita de propuesta de quiosco de subtítulos para museos",
      "Propuesta de quiosco de subtítulos para museos"
    ],
    "bus-stop-shade-thesis-defense": [
      "Plantilla PowerPoint gratuita de defensa de tesis sobre la sombra en paradas de autobús",
      "Defensa de tesis sobre la sombra en paradas de autobús"
    ]
  },
  "ru": {
    "museum-offline-caption-kiosk-proposal": [
      "Бесплатный шаблон PowerPoint для проекта киоска с субтитрами в музее",
      "Проект музейного киоска с субтитрами"
    ],
    "bus-stop-shade-thesis-defense": [
      "Бесплатный шаблон PowerPoint для защиты исследования тени на автобусных остановках",
      "Защита исследования тени на автобусных остановках"
    ]
  }
};

const localized20261203Names: Partial<Record<Locale, Record<string, [string, string]>>> = {
  "zh-CN": {
    "used-book-buying-business-plan": [
      "免费二手书店收书经营计划 PowerPoint 模板",
      "二手书店收书经营计划"
    ],
    "letterpress-print-studio-profile": [
      "免费凸版印刷工作室简介 PowerPoint 模板",
      "凸版印刷工作室简介"
    ],
    "steady-beat-and-rest-music-lesson": [
      "免费稳定节拍与休止音乐课 PowerPoint 模板",
      "稳定节拍与休止音乐课"
    ]
  },
  "zh-TW": {
    "used-book-buying-business-plan": [
      "免費二手書店收書營運計畫 PowerPoint 範本",
      "二手書店收書營運計畫"
    ],
    "letterpress-print-studio-profile": [
      "免費凸版印刷工作室簡介 PowerPoint 範本",
      "凸版印刷工作室簡介"
    ],
    "steady-beat-and-rest-music-lesson": [
      "免費穩定節拍與休止音樂課 PowerPoint 範本",
      "穩定節拍與休止音樂課"
    ]
  },
  "ja": {
    "used-book-buying-business-plan": [
      "古書店の買取事業計画 · PowerPoint",
      "古書店の買取事業計画"
    ],
    "letterpress-print-studio-profile": [
      "活版印刷スタジオの会社紹介 · PowerPoint",
      "活版印刷スタジオの会社紹介"
    ],
    "steady-beat-and-rest-music-lesson": [
      "拍と休符の音楽レッスン · PowerPoint",
      "拍と休符の音楽レッスン"
    ]
  },
  "ko": {
    "used-book-buying-business-plan": [
      "중고 서점 도서 매입 사업 계획 · PowerPoint",
      "중고 서점 도서 매입 사업 계획"
    ],
    "letterpress-print-studio-profile": [
      "활판 인쇄 스튜디오 소개 · PowerPoint",
      "활판 인쇄 스튜디오 소개"
    ],
    "steady-beat-and-rest-music-lesson": [
      "일정한 박과 쉼표 음악 수업 · PowerPoint",
      "일정한 박과 쉼표 음악 수업"
    ]
  },
  "fr": {
    "used-book-buying-business-plan": [
      "Plan d’achat de livres d’occasion · PowerPoint",
      "Plan d’achat de livres d’occasion"
    ],
    "letterpress-print-studio-profile": [
      "Présentation d’un atelier de typographie · PowerPoint",
      "Présentation d’un atelier de typographie"
    ],
    "steady-beat-and-rest-music-lesson": [
      "Leçon de musique sur la pulsation et les silences · PowerPoint",
      "Leçon de musique sur la pulsation et les silences"
    ]
  },
  "es": {
    "used-book-buying-business-plan": [
      "Plan de compra para una librería de segunda mano · PowerPoint",
      "Plan de compra para una librería de segunda mano"
    ],
    "letterpress-print-studio-profile": [
      "Perfil de un taller de impresión tipográfica · PowerPoint",
      "Perfil de un taller de impresión tipográfica"
    ],
    "steady-beat-and-rest-music-lesson": [
      "Clase de música sobre el pulso y los silencios · PowerPoint",
      "Clase de música sobre el pulso y los silencios"
    ]
  },
  "ru": {
    "used-book-buying-business-plan": [
      "Бизнес-план по закупке подержанных книг · PowerPoint",
      "Бизнес-план по закупке подержанных книг"
    ],
    "letterpress-print-studio-profile": [
      "Презентация мастерской высокой печати · PowerPoint",
      "Презентация мастерской высокой печати"
    ],
    "steady-beat-and-rest-music-lesson": [
      "Урок музыки о пульсе и паузах · PowerPoint",
      "Урок музыки о пульсе и паузах"
    ]
  }
};

const localized20261216Names: Partial<Record<Locale, Record<string, [string, string]>>> = {
  "zh-CN": {
    "wholesale-candle-business-plan": ["免费蜡烛批发商业计划 PowerPoint 模板", "蜡烛批发商业计划"],
    "group-trip-poll-startup-pitch": ["免费团体旅行投票应用路演 PowerPoint 模板", "团体旅行投票应用路演"],
    "wooden-toy-workshop-company-profile": ["免费木制玩具工坊介绍 PowerPoint 模板", "木制玩具工坊介绍"],
    "bubble-tea-loyalty-marketing-plan": ["免费珍珠奶茶集点营销计划 PowerPoint 模板", "珍珠奶茶集点营销计划"],
    "lunchtime-chess-club-project-proposal": ["免费校园午间国际象棋社提案 PowerPoint 模板", "校园午间国际象棋社提案"],
    "sales-cycle-length-report": ["免费销售周期分析报告 PowerPoint 模板", "销售周期分析报告"],
    "telling-time-half-past-lesson": ["免费认识钟表与半点读法 PowerPoint 模板", "认识钟表与半点读法"],
    "landscape-horizon-thesis-defense": ["免费风景画地平线研究答辩 PowerPoint 模板", "风景画地平线研究答辩"],
    "meal-recall-clinical-case": ["免费膳食回顾病例讨论 PowerPoint 模板", "膳食回顾病例讨论"],
    "library-chatbot-evaluation": ["免费图书馆 AI 聊天机器人评估 PowerPoint 模板", "图书馆 AI 聊天机器人评估"],
    "shadow-puppet-design-portfolio": ["免费皮影偶设计作品集 PowerPoint 模板", "皮影偶设计作品集"],
    "recurring-events-product-roadmap": ["免费日历重复日程功能路线图 PowerPoint 模板", "日历重复日程功能路线图"],
  },
  "zh-TW": {
    "wholesale-candle-business-plan": ["免費蠟燭批發商業計畫 PowerPoint 範本", "蠟燭批發商業計畫"],
    "group-trip-poll-startup-pitch": ["免費團體旅遊投票應用程式募資簡報 PowerPoint 範本", "團體旅遊投票應用程式募資簡報"],
    "wooden-toy-workshop-company-profile": ["免費木製玩具工坊介紹 PowerPoint 範本", "木製玩具工坊介紹"],
    "bubble-tea-loyalty-marketing-plan": ["免費珍珠奶茶集點行銷計畫 PowerPoint 範本", "珍珠奶茶集點行銷計畫"],
    "lunchtime-chess-club-project-proposal": ["免費校園午間西洋棋社提案 PowerPoint 範本", "校園午間西洋棋社提案"],
    "sales-cycle-length-report": ["免費銷售週期分析報告 PowerPoint 範本", "銷售週期分析報告"],
    "telling-time-half-past-lesson": ["免費認識時鐘與半點讀法 PowerPoint 範本", "認識時鐘與半點讀法"],
    "landscape-horizon-thesis-defense": ["免費風景畫地平線研究口試 PowerPoint 範本", "風景畫地平線研究口試"],
    "meal-recall-clinical-case": ["免費飲食回憶訪談病例討論 PowerPoint 範本", "飲食回憶訪談病例討論"],
    "library-chatbot-evaluation": ["免費圖書館 AI 聊天機器人評估 PowerPoint 範本", "圖書館 AI 聊天機器人評估"],
    "shadow-puppet-design-portfolio": ["免費皮影偶設計作品集 PowerPoint 範本", "皮影偶設計作品集"],
    "recurring-events-product-roadmap": ["免費行事曆重複活動功能藍圖 PowerPoint 範本", "行事曆重複活動功能藍圖"],
  },
  ja: {
    "wholesale-candle-business-plan": ["キャンドル卸売の事業計画用の無料 PowerPoint テンプレート", "キャンドル卸売の事業計画"],
    "group-trip-poll-startup-pitch": ["グループ旅行の日程投票アプリのピッチ用の無料 PowerPoint テンプレート", "グループ旅行の日程投票アプリのピッチ"],
    "wooden-toy-workshop-company-profile": ["木のおもちゃ工房の会社紹介用の無料 PowerPoint テンプレート", "木のおもちゃ工房の会社紹介"],
    "bubble-tea-loyalty-marketing-plan": ["タピオカティー店のスタンプカード販促計画用の無料 PowerPoint テンプレート", "タピオカティー店のスタンプカード販促計画"],
    "lunchtime-chess-club-project-proposal": ["昼休みのチェスクラブ設立提案用の無料 PowerPoint テンプレート", "昼休みのチェスクラブ設立提案"],
    "sales-cycle-length-report": ["営業サイクルの期間分析レポート用の無料 PowerPoint テンプレート", "営業サイクルの期間分析レポート"],
    "telling-time-half-past-lesson": ["時計の読み方と「何時半」の授業用の無料 PowerPoint テンプレート", "時計の読み方と「何時半」の授業"],
    "landscape-horizon-thesis-defense": ["風景画の地平線に関する論文発表用の無料 PowerPoint テンプレート", "風景画の地平線に関する論文発表"],
    "meal-recall-clinical-case": ["食事の聞き取りに関する症例検討用の無料 PowerPoint テンプレート", "食事の聞き取りに関する症例検討"],
    "library-chatbot-evaluation": ["図書館のAIチャットボット評価用の無料 PowerPoint テンプレート", "図書館のAIチャットボット評価"],
    "shadow-puppet-design-portfolio": ["影絵人形のデザイン作品集用の無料 PowerPoint テンプレート", "影絵人形のデザイン作品集"],
    "recurring-events-product-roadmap": ["カレンダーの繰り返し予定機能のロードマップ用の無料 PowerPoint テンプレート", "カレンダーの繰り返し予定機能のロードマップ"],
  },
  ko: {
    "wholesale-candle-business-plan": ["양초 도매 사업 계획 무료 PowerPoint 템플릿", "양초 도매 사업 계획"],
    "group-trip-poll-startup-pitch": ["단체 여행 투표 앱 투자 유치 발표 무료 PowerPoint 템플릿", "단체 여행 투표 앱 투자 유치 발표"],
    "wooden-toy-workshop-company-profile": ["나무 장난감 공방 소개 무료 PowerPoint 템플릿", "나무 장난감 공방 소개"],
    "bubble-tea-loyalty-marketing-plan": ["버블티 적립 카드 마케팅 계획 무료 PowerPoint 템플릿", "버블티 적립 카드 마케팅 계획"],
    "lunchtime-chess-club-project-proposal": ["점심시간 체스 동아리 제안 무료 PowerPoint 템플릿", "점심시간 체스 동아리 제안"],
    "sales-cycle-length-report": ["영업 주기 분석 보고서 무료 PowerPoint 템플릿", "영업 주기 분석 보고서"],
    "telling-time-half-past-lesson": ["시계로 몇 시 반인지 읽는 수업 무료 PowerPoint 템플릿", "시계로 몇 시 반인지 읽는 수업"],
    "landscape-horizon-thesis-defense": ["풍경화의 지평선 연구 논문 심사 무료 PowerPoint 템플릿", "풍경화의 지평선 연구 논문 심사"],
    "meal-recall-clinical-case": ["식사 회상 면담 증례 토의 무료 PowerPoint 템플릿", "식사 회상 면담 증례 토의"],
    "library-chatbot-evaluation": ["도서관 AI 챗봇 평가 무료 PowerPoint 템플릿", "도서관 AI 챗봇 평가"],
    "shadow-puppet-design-portfolio": ["그림자 인형 디자인 포트폴리오 무료 PowerPoint 템플릿", "그림자 인형 디자인 포트폴리오"],
    "recurring-events-product-roadmap": ["캘린더 반복 일정 기능 로드맵 무료 PowerPoint 템플릿", "캘린더 반복 일정 기능 로드맵"],
  },
  fr: {
    "wholesale-candle-business-plan": ["Plan d’affaires pour la vente de bougies en gros – Modèle PowerPoint gratuit", "Plan d’affaires pour la vente de bougies en gros"],
    "group-trip-poll-startup-pitch": ["Pitch d’une application de vote pour les voyages en groupe – Modèle PowerPoint gratuit", "Pitch d’une application de vote pour les voyages en groupe"],
    "wooden-toy-workshop-company-profile": ["Présentation d’un atelier de jouets en bois – Modèle PowerPoint gratuit", "Présentation d’un atelier de jouets en bois"],
    "bubble-tea-loyalty-marketing-plan": ["Programme de fidélité pour un bar à thé aux perles – Modèle PowerPoint gratuit", "Programme de fidélité pour un bar à thé aux perles"],
    "lunchtime-chess-club-project-proposal": ["Projet de club d’échecs à la pause déjeuner – Modèle PowerPoint gratuit", "Projet de club d’échecs à la pause déjeuner"],
    "sales-cycle-length-report": ["Rapport sur la durée du cycle de vente – Modèle PowerPoint gratuit", "Rapport sur la durée du cycle de vente"],
    "telling-time-half-past-lesson": ["Apprendre à lire les demi-heures – Modèle PowerPoint gratuit", "Apprendre à lire les demi-heures"],
    "landscape-horizon-thesis-defense": ["Soutenance sur la ligne d’horizon en peinture – Modèle PowerPoint gratuit", "Soutenance sur la ligne d’horizon en peinture"],
    "meal-recall-clinical-case": ["Cas clinique sur le rappel alimentaire – Modèle PowerPoint gratuit", "Cas clinique sur le rappel alimentaire"],
    "library-chatbot-evaluation": ["Évaluation d’un agent conversationnel de bibliothèque – Modèle PowerPoint gratuit", "Évaluation d’un agent conversationnel de bibliothèque"],
    "shadow-puppet-design-portfolio": ["Portfolio de marionnettes d’ombres – Modèle PowerPoint gratuit", "Portfolio de marionnettes d’ombres"],
    "recurring-events-product-roadmap": ["Feuille de route des événements récurrents – Modèle PowerPoint gratuit", "Feuille de route des événements récurrents"],
  },
  es: {
    "wholesale-candle-business-plan": ["Plan de negocio de venta de velas al por mayor – Plantilla de PowerPoint gratuita", "Plan de negocio de venta de velas al por mayor"],
    "group-trip-poll-startup-pitch": ["Presentación de una aplicación de votación para viajes en grupo – Plantilla de PowerPoint gratuita", "Presentación de una aplicación de votación para viajes en grupo"],
    "wooden-toy-workshop-company-profile": ["Perfil de un taller de juguetes de madera – Plantilla de PowerPoint gratuita", "Perfil de un taller de juguetes de madera"],
    "bubble-tea-loyalty-marketing-plan": ["Plan de fidelización para una tienda de té de burbujas – Plantilla de PowerPoint gratuita", "Plan de fidelización para una tienda de té de burbujas"],
    "lunchtime-chess-club-project-proposal": ["Propuesta de club de ajedrez al mediodía – Plantilla de PowerPoint gratuita", "Propuesta de club de ajedrez al mediodía"],
    "sales-cycle-length-report": ["Informe de duración del ciclo de ventas – Plantilla de PowerPoint gratuita", "Informe de duración del ciclo de ventas"],
    "telling-time-half-past-lesson": ["Aprender a leer las horas y las medias horas – Plantilla de PowerPoint gratuita", "Aprender a leer las horas y las medias horas"],
    "landscape-horizon-thesis-defense": ["Defensa de tesis sobre el horizonte en la pintura de paisajes – Plantilla de PowerPoint gratuita", "Defensa de tesis sobre el horizonte en la pintura de paisajes"],
    "meal-recall-clinical-case": ["Caso clínico sobre el recordatorio alimentario – Plantilla de PowerPoint gratuita", "Caso clínico sobre el recordatorio alimentario"],
    "library-chatbot-evaluation": ["Evaluación de un chatbot de biblioteca – Plantilla de PowerPoint gratuita", "Evaluación de un chatbot de biblioteca"],
    "shadow-puppet-design-portfolio": ["Portafolio de títeres de sombras – Plantilla de PowerPoint gratuita", "Portafolio de títeres de sombras"],
    "recurring-events-product-roadmap": ["Hoja de ruta de eventos recurrentes del calendario – Plantilla de PowerPoint gratuita", "Hoja de ruta de eventos recurrentes del calendario"],
  },
  ru: {
    "wholesale-candle-business-plan": ["Бизнес-план оптовой продажи свечей — бесплатный шаблон PowerPoint", "Бизнес-план оптовой продажи свечей"],
    "group-trip-poll-startup-pitch": ["Презентация приложения для выбора дат групповой поездки — бесплатный шаблон PowerPoint", "Презентация приложения для выбора дат групповой поездки"],
    "wooden-toy-workshop-company-profile": ["Знакомство с мастерской деревянных игрушек — бесплатный шаблон PowerPoint", "Знакомство с мастерской деревянных игрушек"],
    "bubble-tea-loyalty-marketing-plan": ["Программа лояльности для кафе бабл-ти — бесплатный шаблон PowerPoint", "Программа лояльности для кафе бабл-ти"],
    "lunchtime-chess-club-project-proposal": ["Проект школьного шахматного клуба на большой перемене — бесплатный шаблон PowerPoint", "Проект школьного шахматного клуба на большой перемене"],
    "sales-cycle-length-report": ["Отчёт о длительности цикла продаж — бесплатный шаблон PowerPoint", "Отчёт о длительности цикла продаж"],
    "telling-time-half-past-lesson": ["Урок чтения времени по часам с шагом в полчаса — бесплатный шаблон PowerPoint", "Урок чтения времени по часам с шагом в полчаса"],
    "landscape-horizon-thesis-defense": ["Защита исследования линии горизонта в пейзаже — бесплатный шаблон PowerPoint", "Защита исследования линии горизонта в пейзаже"],
    "meal-recall-clinical-case": ["Клинический разбор пищевого анамнеза — бесплатный шаблон PowerPoint", "Клинический разбор пищевого анамнеза"],
    "library-chatbot-evaluation": ["Оценка библиотечного ИИ-чат-бота — бесплатный шаблон PowerPoint", "Оценка библиотечного ИИ-чат-бота"],
    "shadow-puppet-design-portfolio": ["Портфолио кукол для театра теней — бесплатный шаблон PowerPoint", "Портфолио кукол для театра теней"],
    "recurring-events-product-roadmap": ["Дорожная карта повторяющихся событий календаря — бесплатный шаблон PowerPoint", "Дорожная карта повторяющихся событий календаря"],
  },
};

const localized20261215Names: Partial<Record<Locale, Record<string, [string, string]>>> = {
  "zh-CN": {
    "piano-tuning-business-plan": ["免费钢琴调律服务商业计划 PowerPoint 模板", "钢琴调律服务商业计划"],
    "campus-clothing-swap-app-pitch": ["免费校园换衣应用创业路演 PowerPoint 模板", "校园换衣应用创业路演"],
    "guided-kayak-tour-company-profile": ["免费皮划艇导览公司介绍 PowerPoint 模板", "皮划艇导览公司介绍"],
    "perfume-discovery-set-marketing-plan": ["免费香水试香套装营销计划 PowerPoint 模板", "香水试香套装营销计划"],
    "shopfront-mural-project-proposal": ["免费店面壁画项目提案 PowerPoint 模板", "店面壁画项目提案"],
    "units-per-transaction-sales-report": ["免费零售客单件数销售报告 PowerPoint 模板", "零售客单件数销售报告"],
    "prepositions-of-place-english-lesson": ["免费英语方位介词课 PowerPoint 模板", "英语方位介词课"],
    "silent-film-intertitle-thesis-defense": ["免费默片字幕卡研究答辩 PowerPoint 模板", "默片字幕卡研究答辩"],
    "audiology-listening-history-clinical-case": ["免费听力学问诊病例讨论 PowerPoint 模板", "听力学问诊病例讨论"],
    "fruit-sorting-computer-vision-brief": ["免费水果分拣计算机视觉方案 PowerPoint 模板", "水果分拣计算机视觉方案"],
    "stained-glass-window-portfolio": ["免费彩绘玻璃窗作品集 PowerPoint 模板", "彩绘玻璃窗作品集"],
    "version-history-product-roadmap": ["免费文档版本历史功能路线图 PowerPoint 模板", "文档版本历史功能路线图"],
  },
  "zh-TW": {
    "piano-tuning-business-plan": ["免費鋼琴調音服務營運計畫 PowerPoint 範本", "鋼琴調音服務營運計畫"],
    "campus-clothing-swap-app-pitch": ["免費校園衣物交換應用程式創業簡報 PowerPoint 範本", "校園衣物交換應用程式創業簡報"],
    "guided-kayak-tour-company-profile": ["免費獨木舟導覽公司介紹 PowerPoint 範本", "獨木舟導覽公司介紹"],
    "perfume-discovery-set-marketing-plan": ["免費香水試香組行銷計畫 PowerPoint 範本", "香水試香組行銷計畫"],
    "shopfront-mural-project-proposal": ["免費店面壁畫專案提案 PowerPoint 範本", "店面壁畫專案提案"],
    "units-per-transaction-sales-report": ["免費零售平均每筆交易件數報告 PowerPoint 範本", "零售平均每筆交易件數報告"],
    "prepositions-of-place-english-lesson": ["免費英語地方介系詞教案 PowerPoint 範本", "英語地方介系詞教案"],
    "silent-film-intertitle-thesis-defense": ["免費默片字幕卡論文口試 PowerPoint 範本", "默片字幕卡論文口試"],
    "audiology-listening-history-clinical-case": ["免費聽力學問診病例討論 PowerPoint 範本", "聽力學問診病例討論"],
    "fruit-sorting-computer-vision-brief": ["免費水果分揀電腦視覺方案 PowerPoint 範本", "水果分揀電腦視覺方案"],
    "stained-glass-window-portfolio": ["免費彩色玻璃窗作品集 PowerPoint 範本", "彩色玻璃窗作品集"],
    "version-history-product-roadmap": ["免費文件版本紀錄功能藍圖 PowerPoint 範本", "文件版本紀錄功能藍圖"],
  },
  ja: {
    "piano-tuning-business-plan": ["無料のピアノ調律サービスの事業計画用 PowerPoint テンプレート", "ピアノ調律サービスの事業計画"],
    "campus-clothing-swap-app-pitch": ["無料の学内衣類交換アプリの起業ピッチ用 PowerPoint テンプレート", "学内衣類交換アプリの起業ピッチ"],
    "guided-kayak-tour-company-profile": ["無料のカヤックツアー会社紹介用 PowerPoint テンプレート", "カヤックツアー会社紹介"],
    "perfume-discovery-set-marketing-plan": ["無料の香水お試しセットの販促計画用 PowerPoint テンプレート", "香水お試しセットの販促計画"],
    "shopfront-mural-project-proposal": ["無料の店舗壁画プロジェクト提案用 PowerPoint テンプレート", "店舗壁画プロジェクト提案"],
    "units-per-transaction-sales-report": ["無料の小売店の客単点数レポート用 PowerPoint テンプレート", "小売店の客単点数レポート"],
    "prepositions-of-place-english-lesson": ["無料の場所を表す英語の前置詞の授業用 PowerPoint テンプレート", "場所を表す英語の前置詞の授業"],
    "silent-film-intertitle-thesis-defense": ["無料の無声映画の中間字幕に関する論文発表用 PowerPoint テンプレート", "無声映画の中間字幕に関する論文発表"],
    "audiology-listening-history-clinical-case": ["無料の聴取状況の問診に関する症例検討用 PowerPoint テンプレート", "聴取状況の問診に関する症例検討"],
    "fruit-sorting-computer-vision-brief": ["無料の果物選別のための画像認識用 PowerPoint テンプレート", "果物選別のための画像認識"],
    "stained-glass-window-portfolio": ["無料のステンドグラスの作品集用 PowerPoint テンプレート", "ステンドグラスの作品集"],
    "version-history-product-roadmap": ["無料の文書の版履歴機能のロードマップ用 PowerPoint テンプレート", "文書の版履歴機能のロードマップ"],
  },
  ko: {
    "piano-tuning-business-plan": ["무료 피아노 조율 서비스 사업 계획 PowerPoint 템플릿", "피아노 조율 서비스 사업 계획"],
    "campus-clothing-swap-app-pitch": ["무료 교내 의류 교환 앱 창업 피치 PowerPoint 템플릿", "교내 의류 교환 앱 창업 피치"],
    "guided-kayak-tour-company-profile": ["무료 카약 투어 회사 소개 PowerPoint 템플릿", "카약 투어 회사 소개"],
    "perfume-discovery-set-marketing-plan": ["무료 향수 체험 세트 마케팅 계획 PowerPoint 템플릿", "향수 체험 세트 마케팅 계획"],
    "shopfront-mural-project-proposal": ["무료 상점 외벽 벽화 프로젝트 제안 PowerPoint 템플릿", "상점 외벽 벽화 프로젝트 제안"],
    "units-per-transaction-sales-report": ["무료 거래당 평균 판매 수량 보고서 PowerPoint 템플릿", "거래당 평균 판매 수량 보고서"],
    "prepositions-of-place-english-lesson": ["무료 장소를 나타내는 영어 전치사 수업 PowerPoint 템플릿", "장소를 나타내는 영어 전치사 수업"],
    "silent-film-intertitle-thesis-defense": ["무료 무성 영화 중간 자막 논문 심사 PowerPoint 템플릿", "무성 영화 중간 자막 논문 심사"],
    "audiology-listening-history-clinical-case": ["무료 청취 상황 문진 사례 토의 PowerPoint 템플릿", "청취 상황 문진 사례 토의"],
    "fruit-sorting-computer-vision-brief": ["무료 과일 선별 컴퓨터 비전 PowerPoint 템플릿", "과일 선별 컴퓨터 비전"],
    "stained-glass-window-portfolio": ["무료 스테인드글라스 창 작품집 PowerPoint 템플릿", "스테인드글라스 창 작품집"],
    "version-history-product-roadmap": ["무료 문서 버전 기록 기능 로드맵 PowerPoint 템플릿", "문서 버전 기록 기능 로드맵"],
  },
  fr: {
    "piano-tuning-business-plan": ["Plan d’affaires pour un accordeur de pianos · Modèle PowerPoint gratuit", "Plan d’affaires pour un accordeur de pianos"],
    "campus-clothing-swap-app-pitch": ["Pitch d’application de troc de vêtements sur le campus · Modèle PowerPoint gratuit", "Pitch d’application de troc de vêtements sur le campus"],
    "guided-kayak-tour-company-profile": ["Présentation d’une agence de balades en kayak · Modèle PowerPoint gratuit", "Présentation d’une agence de balades en kayak"],
    "perfume-discovery-set-marketing-plan": ["Plan marketing pour un coffret découverte de parfums · Modèle PowerPoint gratuit", "Plan marketing pour un coffret découverte de parfums"],
    "shopfront-mural-project-proposal": ["Projet de fresque sur une devanture · Modèle PowerPoint gratuit", "Projet de fresque sur une devanture"],
    "units-per-transaction-sales-report": ["Rapport sur le nombre d’articles par ticket · Modèle PowerPoint gratuit", "Rapport sur le nombre d’articles par ticket"],
    "prepositions-of-place-english-lesson": ["Cours d’anglais sur les prépositions de lieu · Modèle PowerPoint gratuit", "Cours d’anglais sur les prépositions de lieu"],
    "silent-film-intertitle-thesis-defense": ["Soutenance sur les intertitres du cinéma muet · Modèle PowerPoint gratuit", "Soutenance sur les intertitres du cinéma muet"],
    "audiology-listening-history-clinical-case": ["Cas clinique sur les situations d’écoute en audiologie · Modèle PowerPoint gratuit", "Cas clinique sur les situations d’écoute en audiologie"],
    "fruit-sorting-computer-vision-brief": ["Vision par ordinateur pour le tri des fruits · Modèle PowerPoint gratuit", "Vision par ordinateur pour le tri des fruits"],
    "stained-glass-window-portfolio": ["Portfolio de vitraux · Modèle PowerPoint gratuit", "Portfolio de vitraux"],
    "version-history-product-roadmap": ["Feuille de route de l’historique des versions · Modèle PowerPoint gratuit", "Feuille de route de l’historique des versions"],
  },
  es: {
    "piano-tuning-business-plan": ["Plan de negocio de afinación de pianos · Plantilla de PowerPoint gratis", "Plan de negocio de afinación de pianos"],
    "campus-clothing-swap-app-pitch": ["Pitch de una aplicación de intercambio de ropa en el campus · Plantilla de PowerPoint gratis", "Pitch de una aplicación de intercambio de ropa en el campus"],
    "guided-kayak-tour-company-profile": ["Perfil de una empresa de excursiones en kayak · Plantilla de PowerPoint gratis", "Perfil de una empresa de excursiones en kayak"],
    "perfume-discovery-set-marketing-plan": ["Plan de marketing para un estuche de muestras de perfume · Plantilla de PowerPoint gratis", "Plan de marketing para un estuche de muestras de perfume"],
    "shopfront-mural-project-proposal": ["Propuesta de mural para un escaparate · Plantilla de PowerPoint gratis", "Propuesta de mural para un escaparate"],
    "units-per-transaction-sales-report": ["Informe de unidades por transacción · Plantilla de PowerPoint gratis", "Informe de unidades por transacción"],
    "prepositions-of-place-english-lesson": ["Clase de inglés sobre preposiciones de lugar · Plantilla de PowerPoint gratis", "Clase de inglés sobre preposiciones de lugar"],
    "silent-film-intertitle-thesis-defense": ["Defensa de tesis sobre los intertítulos del cine mudo · Plantilla de PowerPoint gratis", "Defensa de tesis sobre los intertítulos del cine mudo"],
    "audiology-listening-history-clinical-case": ["Caso clínico de audiología sobre situaciones de escucha · Plantilla de PowerPoint gratis", "Caso clínico de audiología sobre situaciones de escucha"],
    "fruit-sorting-computer-vision-brief": ["Visión artificial para clasificar frutas · Plantilla de PowerPoint gratis", "Visión artificial para clasificar frutas"],
    "stained-glass-window-portfolio": ["Portafolio de vitrales · Plantilla de PowerPoint gratis", "Portafolio de vitrales"],
    "version-history-product-roadmap": ["Hoja de ruta del historial de versiones · Plantilla de PowerPoint gratis", "Hoja de ruta del historial de versiones"],
  },
  ru: {
    "piano-tuning-business-plan": ["Бизнес-план мастера по настройке фортепиано · Бесплатный шаблон PowerPoint", "Бизнес-план мастера по настройке фортепиано"],
    "campus-clothing-swap-app-pitch": ["Питч приложения для обмена одеждой в кампусе · Бесплатный шаблон PowerPoint", "Питч приложения для обмена одеждой в кампусе"],
    "guided-kayak-tour-company-profile": ["Презентация компании по организации туров на каяках · Бесплатный шаблон PowerPoint", "Презентация компании по организации туров на каяках"],
    "perfume-discovery-set-marketing-plan": ["Маркетинговый план для набора пробников духов · Бесплатный шаблон PowerPoint", "Маркетинговый план для набора пробников духов"],
    "shopfront-mural-project-proposal": ["Проект росписи витрины · Бесплатный шаблон PowerPoint", "Проект росписи витрины"],
    "units-per-transaction-sales-report": ["Отчёт о среднем количестве товаров в чеке · Бесплатный шаблон PowerPoint", "Отчёт о среднем количестве товаров в чеке"],
    "prepositions-of-place-english-lesson": ["Урок английского языка о предлогах места · Бесплатный шаблон PowerPoint", "Урок английского языка о предлогах места"],
    "silent-film-intertitle-thesis-defense": ["Защита работы об интертитрах немого кино · Бесплатный шаблон PowerPoint", "Защита работы об интертитрах немого кино"],
    "audiology-listening-history-clinical-case": ["Разбор анамнеза в аудиологии · Бесплатный шаблон PowerPoint", "Разбор анамнеза в аудиологии"],
    "fruit-sorting-computer-vision-brief": ["Компьютерное зрение для сортировки фруктов · Бесплатный шаблон PowerPoint", "Компьютерное зрение для сортировки фруктов"],
    "stained-glass-window-portfolio": ["Портфолио витражей · Бесплатный шаблон PowerPoint", "Портфолио витражей"],
    "version-history-product-roadmap": ["Дорожная карта функции истории версий · Бесплатный шаблон PowerPoint", "Дорожная карта функции истории версий"],
  },
};

const localized20261213Names: Partial<Record<Locale, Record<string, [string, string]>>> = {
  "zh-CN": {
    "bouldering-gym-business-plan": ["免费抱石攀岩馆商业计划书 PowerPoint 模板", "抱石攀岩馆商业计划书"],
    "shared-parking-startup-pitch": ["免费共享停车创业路演 PowerPoint 模板", "共享停车创业路演"],
    "passenger-ferry-shipyard-profile": ["免费客渡船船厂介绍 PowerPoint 模板", "客渡船船厂介绍"],
    "soccer-club-sponsorship-marketing-plan": ["免费足球俱乐部赞助营销计划 PowerPoint 模板", "足球俱乐部赞助营销计划"],
    "neighborhood-seed-library-proposal": ["免费社区种子图书馆项目提案 PowerPoint 模板", "社区种子图书馆项目提案"],
    "accessory-attach-rate-sales-report": ["免费配件连带率销售报告 PowerPoint 模板", "配件连带率销售报告"],
    "butterfly-line-symmetry-lesson": ["免费蝴蝶轴对称数学课 PowerPoint 模板", "蝴蝶轴对称数学课"],
    "beach-pebble-geology-thesis-defense": ["免费海滩卵石地质学论文答辩 PowerPoint 模板", "海滩卵石地质学论文答辩"],
    "ankle-pain-symptom-diary-clinical-case": ["免费踝痛症状日记病例讨论 PowerPoint 模板", "踝痛症状日记病例讨论"],
    "ai-caption-timing-review": ["免费AI 字幕时间校对 PowerPoint 模板", "AI 字幕时间校对"],
    "enamel-jewelry-design-portfolio": ["免费珐琅珠宝设计作品集 PowerPoint 模板", "珐琅珠宝设计作品集"],
    "notification-preferences-product-roadmap": ["免费通知偏好设置产品路线图 PowerPoint 模板", "通知偏好设置产品路线图"],
  },
  "zh-TW": {
    "bouldering-gym-business-plan": ["免費抱石攀岩館營運計畫書 PowerPoint 範本", "抱石攀岩館營運計畫書"],
    "shared-parking-startup-pitch": ["免費共享停車位創業簡報 PowerPoint 範本", "共享停車位創業簡報"],
    "passenger-ferry-shipyard-profile": ["免費客渡船造船廠介紹 PowerPoint 範本", "客渡船造船廠介紹"],
    "soccer-club-sponsorship-marketing-plan": ["免費足球俱樂部贊助行銷計畫 PowerPoint 範本", "足球俱樂部贊助行銷計畫"],
    "neighborhood-seed-library-proposal": ["免費社區種子圖書館專案提案 PowerPoint 範本", "社區種子圖書館專案提案"],
    "accessory-attach-rate-sales-report": ["免費配件加購率銷售報告 PowerPoint 範本", "配件加購率銷售報告"],
    "butterfly-line-symmetry-lesson": ["免費蝴蝶線對稱數學課 PowerPoint 範本", "蝴蝶線對稱數學課"],
    "beach-pebble-geology-thesis-defense": ["免費海灘卵石地質學論文口試 PowerPoint 範本", "海灘卵石地質學論文口試"],
    "ankle-pain-symptom-diary-clinical-case": ["免費腳踝疼痛症狀日誌病例討論 PowerPoint 範本", "腳踝疼痛症狀日誌病例討論"],
    "ai-caption-timing-review": ["免費AI 字幕時間校對 PowerPoint 範本", "AI 字幕時間校對"],
    "enamel-jewelry-design-portfolio": ["免費琺瑯珠寶設計作品集 PowerPoint 範本", "琺瑯珠寶設計作品集"],
    "notification-preferences-product-roadmap": ["免費通知偏好設定產品路線圖 PowerPoint 範本", "通知偏好設定產品路線圖"],
  },
  "ja": {
    "bouldering-gym-business-plan": ["無料のPowerPointテンプレート｜ボルダリングジムの事業計画", "ボルダリングジムの事業計画"],
    "shared-parking-startup-pitch": ["無料のPowerPointテンプレート｜駐車場シェア事業のピッチ", "駐車場シェア事業のピッチ"],
    "passenger-ferry-shipyard-profile": ["無料のPowerPointテンプレート｜旅客フェリー造船所の会社紹介", "旅客フェリー造船所の会社紹介"],
    "soccer-club-sponsorship-marketing-plan": ["無料のPowerPointテンプレート｜サッカークラブのスポンサー獲得計画", "サッカークラブのスポンサー獲得計画"],
    "neighborhood-seed-library-proposal": ["無料のPowerPointテンプレート｜地域の種子図書館の企画提案", "地域の種子図書館の企画提案"],
    "accessory-attach-rate-sales-report": ["無料のPowerPointテンプレート｜アクセサリー同時購入率の販売レポート", "アクセサリー同時購入率の販売レポート"],
    "butterfly-line-symmetry-lesson": ["無料のPowerPointテンプレート｜チョウで学ぶ線対称の授業", "チョウで学ぶ線対称の授業"],
    "beach-pebble-geology-thesis-defense": ["無料のPowerPointテンプレート｜海岸の礫に関する地質学の学位論文発表", "海岸の礫に関する地質学の学位論文発表"],
    "ankle-pain-symptom-diary-clinical-case": ["無料のPowerPointテンプレート｜足関節痛の症状日誌を使った症例検討", "足関節痛の症状日誌を使った症例検討"],
    "ai-caption-timing-review": ["無料のPowerPointテンプレート｜AI字幕の表示タイミング検証", "AI字幕の表示タイミング検証"],
    "enamel-jewelry-design-portfolio": ["無料のPowerPointテンプレート｜七宝ジュエリー作品集", "七宝ジュエリー作品集"],
    "notification-preferences-product-roadmap": ["無料のPowerPointテンプレート｜通知設定の製品ロードマップ", "通知設定の製品ロードマップ"],
  },
  "ko": {
    "bouldering-gym-business-plan": ["무료 볼더링 암장 사업 계획서 PowerPoint 템플릿", "볼더링 암장 사업 계획서"],
    "shared-parking-startup-pitch": ["무료 주차 공간 공유 스타트업 투자 제안서 PowerPoint 템플릿", "주차 공간 공유 스타트업 투자 제안서"],
    "passenger-ferry-shipyard-profile": ["무료 여객선 조선소 회사 소개서 PowerPoint 템플릿", "여객선 조선소 회사 소개서"],
    "soccer-club-sponsorship-marketing-plan": ["무료 축구단 후원 마케팅 계획서 PowerPoint 템플릿", "축구단 후원 마케팅 계획서"],
    "neighborhood-seed-library-proposal": ["무료 지역 씨앗 도서관 사업 제안서 PowerPoint 템플릿", "지역 씨앗 도서관 사업 제안서"],
    "accessory-attach-rate-sales-report": ["무료 액세서리 동시 구매율 판매 보고서 PowerPoint 템플릿", "액세서리 동시 구매율 판매 보고서"],
    "butterfly-line-symmetry-lesson": ["무료 나비로 배우는 선대칭 수업 PowerPoint 템플릿", "나비로 배우는 선대칭 수업"],
    "beach-pebble-geology-thesis-defense": ["무료 해변 자갈 지질학 논문 심사 발표 PowerPoint 템플릿", "해변 자갈 지질학 논문 심사 발표"],
    "ankle-pain-symptom-diary-clinical-case": ["무료 발목 통증 일지 증례 토론 PowerPoint 템플릿", "발목 통증 일지 증례 토론"],
    "ai-caption-timing-review": ["무료 AI 자막 타이밍 검토 PowerPoint 템플릿", "AI 자막 타이밍 검토"],
    "enamel-jewelry-design-portfolio": ["무료 에나멜 주얼리 디자인 포트폴리오 PowerPoint 템플릿", "에나멜 주얼리 디자인 포트폴리오"],
    "notification-preferences-product-roadmap": ["무료 알림 설정 제품 로드맵 PowerPoint 템플릿", "알림 설정 제품 로드맵"],
  },
  "fr": {
    "bouldering-gym-business-plan": ["Modèle PowerPoint gratuit · Plan d’affaires d’une salle de bloc", "Plan d’affaires d’une salle de bloc"],
    "shared-parking-startup-pitch": ["Modèle PowerPoint gratuit · Pitch de start-up de stationnement partagé", "Pitch de start-up de stationnement partagé"],
    "passenger-ferry-shipyard-profile": ["Modèle PowerPoint gratuit · Présentation d’un chantier naval de ferries", "Présentation d’un chantier naval de ferries"],
    "soccer-club-sponsorship-marketing-plan": ["Modèle PowerPoint gratuit · Plan de sponsoring d’un club de football", "Plan de sponsoring d’un club de football"],
    "neighborhood-seed-library-proposal": ["Modèle PowerPoint gratuit · Projet de grainothèque de quartier", "Projet de grainothèque de quartier"],
    "accessory-attach-rate-sales-report": ["Modèle PowerPoint gratuit · Rapport sur le taux de vente associée des accessoires", "Rapport sur le taux de vente associée des accessoires"],
    "butterfly-line-symmetry-lesson": ["Modèle PowerPoint gratuit · Leçon de symétrie axiale avec un papillon", "Leçon de symétrie axiale avec un papillon"],
    "beach-pebble-geology-thesis-defense": ["Modèle PowerPoint gratuit · Soutenance de géologie sur les galets de plage", "Soutenance de géologie sur les galets de plage"],
    "ankle-pain-symptom-diary-clinical-case": ["Modèle PowerPoint gratuit · Cas clinique sur un journal de douleur à la cheville", "Cas clinique sur un journal de douleur à la cheville"],
    "ai-caption-timing-review": ["Modèle PowerPoint gratuit · Vérification du calage des sous-titres par IA", "Vérification du calage des sous-titres par IA"],
    "enamel-jewelry-design-portfolio": ["Modèle PowerPoint gratuit · Portfolio de bijoux en émail", "Portfolio de bijoux en émail"],
    "notification-preferences-product-roadmap": ["Modèle PowerPoint gratuit · Feuille de route des préférences de notification", "Feuille de route des préférences de notification"],
  },
  "es": {
    "bouldering-gym-business-plan": ["Plantilla de PowerPoint gratis · Plan de negocio de un gimnasio de búlder", "Plan de negocio de un gimnasio de búlder"],
    "shared-parking-startup-pitch": ["Plantilla de PowerPoint gratis · Pitch de una startup de aparcamiento compartido", "Pitch de una startup de aparcamiento compartido"],
    "passenger-ferry-shipyard-profile": ["Plantilla de PowerPoint gratis · Perfil de un astillero de ferris de pasajeros", "Perfil de un astillero de ferris de pasajeros"],
    "soccer-club-sponsorship-marketing-plan": ["Plantilla de PowerPoint gratis · Plan de patrocinio para un club de fútbol", "Plan de patrocinio para un club de fútbol"],
    "neighborhood-seed-library-proposal": ["Plantilla de PowerPoint gratis · Propuesta de biblioteca vecinal de semillas", "Propuesta de biblioteca vecinal de semillas"],
    "accessory-attach-rate-sales-report": ["Plantilla de PowerPoint gratis · Informe de ventas conjuntas de accesorios", "Informe de ventas conjuntas de accesorios"],
    "butterfly-line-symmetry-lesson": ["Plantilla de PowerPoint gratis · Clase de simetría axial con mariposas", "Clase de simetría axial con mariposas"],
    "beach-pebble-geology-thesis-defense": ["Plantilla de PowerPoint gratis · Defensa de tesis de geología sobre cantos de playa", "Defensa de tesis de geología sobre cantos de playa"],
    "ankle-pain-symptom-diary-clinical-case": ["Plantilla de PowerPoint gratis · Caso clínico con diario de dolor de tobillo", "Caso clínico con diario de dolor de tobillo"],
    "ai-caption-timing-review": ["Plantilla de PowerPoint gratis · Revisión de la sincronización de subtítulos de IA", "Revisión de la sincronización de subtítulos de IA"],
    "enamel-jewelry-design-portfolio": ["Plantilla de PowerPoint gratis · Portafolio de diseño de joyas esmaltadas", "Portafolio de diseño de joyas esmaltadas"],
    "notification-preferences-product-roadmap": ["Plantilla de PowerPoint gratis · Hoja de ruta de las preferencias de notificación", "Hoja de ruta de las preferencias de notificación"],
  },
  "ru": {
    "bouldering-gym-business-plan": ["Бесплатный шаблон PowerPoint · Бизнес-план зала для боулдеринга", "Бизнес-план зала для боулдеринга"],
    "shared-parking-startup-pitch": ["Бесплатный шаблон PowerPoint · Презентация стартапа по совместному использованию парковки", "Презентация стартапа по совместному использованию парковки"],
    "passenger-ferry-shipyard-profile": ["Бесплатный шаблон PowerPoint · Презентация верфи пассажирских паромов", "Презентация верфи пассажирских паромов"],
    "soccer-club-sponsorship-marketing-plan": ["Бесплатный шаблон PowerPoint · План привлечения спонсоров футбольного клуба", "План привлечения спонсоров футбольного клуба"],
    "neighborhood-seed-library-proposal": ["Бесплатный шаблон PowerPoint · Проект районной библиотеки семян", "Проект районной библиотеки семян"],
    "accessory-attach-rate-sales-report": ["Бесплатный шаблон PowerPoint · Отчёт о доле покупок с аксессуарами", "Отчёт о доле покупок с аксессуарами"],
    "butterfly-line-symmetry-lesson": ["Бесплатный шаблон PowerPoint · Урок осевой симметрии на примере бабочки", "Урок осевой симметрии на примере бабочки"],
    "beach-pebble-geology-thesis-defense": ["Бесплатный шаблон PowerPoint · Защита работы по геологии пляжной гальки", "Защита работы по геологии пляжной гальки"],
    "ankle-pain-symptom-diary-clinical-case": ["Бесплатный шаблон PowerPoint · Клинический разбор дневника боли в голеностопе", "Клинический разбор дневника боли в голеностопе"],
    "ai-caption-timing-review": ["Бесплатный шаблон PowerPoint · Проверка синхронизации субтитров ИИ", "Проверка синхронизации субтитров ИИ"],
    "enamel-jewelry-design-portfolio": ["Бесплатный шаблон PowerPoint · Портфолио украшений с эмалью", "Портфолио украшений с эмалью"],
    "notification-preferences-product-roadmap": ["Бесплатный шаблон PowerPoint · Дорожная карта настроек уведомлений", "Дорожная карта настроек уведомлений"],
  },
};

const localized20261212Names: Partial<Record<Locale, Record<string, [string, string]>>> = {
  "zh-CN": {
    "ice-cream-cart-business-plan": ["免费冰淇淋推车商业计划 PowerPoint 模板", "冰淇淋推车商业计划"],
    "rail-connection-startup-pitch": ["免费铁路换乘提醒创业路演 PowerPoint 模板", "铁路换乘提醒创业路演"],
    "sash-window-restoration-company-profile": ["免费提拉窗修复公司介绍 PowerPoint 模板", "提拉窗修复公司介绍"],
    "stargazing-tour-marketing-plan": ["免费观星之旅营销计划 PowerPoint 模板", "观星之旅营销计划"],
    "recess-play-kit-project-proposal": ["免费课间游戏器材借用项目提案 PowerPoint 模板", "课间游戏器材借用项目提案"],
    "discount-leakage-sales-report": ["免费销售折扣流失分析报告 PowerPoint 模板", "销售折扣流失分析报告"],
    "poetry-line-break-lesson": ["免费诗歌分行课 PowerPoint 模板", "诗歌分行课"],
    "pottery-rim-archaeology-thesis-defense": ["免费陶器口沿考古论文答辩 PowerPoint 模板", "陶器口沿考古论文答辩"],
    "pediatric-visit-communication-case": ["免费儿科就诊沟通病例讨论 PowerPoint 模板", "儿科就诊沟通病例讨论"],
    "printed-organizer-fit-technology-brief": ["免费3D 打印适配测试 PowerPoint 模板", "3D 打印适配测试"],
    "stage-makeup-continuity-portfolio": ["免费舞台妆容连戏作品集 PowerPoint 模板", "舞台妆容连戏作品集"],
    "offline-sync-product-roadmap": ["免费离线同步产品路线图 PowerPoint 模板", "离线同步产品路线图"],
  },
  "zh-TW": {
    "ice-cream-cart-business-plan": ["免費冰淇淋推車商業計畫 PowerPoint 範本", "冰淇淋推車商業計畫"],
    "rail-connection-startup-pitch": ["免費鐵路轉乘提醒新創簡報 PowerPoint 範本", "鐵路轉乘提醒新創簡報"],
    "sash-window-restoration-company-profile": ["免費上下推窗修復公司簡介 PowerPoint 範本", "上下推窗修復公司簡介"],
    "stargazing-tour-marketing-plan": ["免費觀星之旅行銷計畫 PowerPoint 範本", "觀星之旅行銷計畫"],
    "recess-play-kit-project-proposal": ["免費下課遊戲器材借用專案提案 PowerPoint 範本", "下課遊戲器材借用專案提案"],
    "discount-leakage-sales-report": ["免費銷售折扣流失分析報告 PowerPoint 範本", "銷售折扣流失分析報告"],
    "poetry-line-break-lesson": ["免費詩歌分行課程 PowerPoint 範本", "詩歌分行課程"],
    "pottery-rim-archaeology-thesis-defense": ["免費陶器口緣考古論文口試 PowerPoint 範本", "陶器口緣考古論文口試"],
    "pediatric-visit-communication-case": ["免費兒科看診溝通病例討論 PowerPoint 範本", "兒科看診溝通病例討論"],
    "printed-organizer-fit-technology-brief": ["免費3D 列印適配測試 PowerPoint 範本", "3D 列印適配測試"],
    "stage-makeup-continuity-portfolio": ["免費舞台妝容連戲作品集 PowerPoint 範本", "舞台妝容連戲作品集"],
    "offline-sync-product-roadmap": ["免費離線同步產品藍圖 PowerPoint 範本", "離線同步產品藍圖"],
  },
  "ja": {
    "ice-cream-cart-business-plan": ["無料のアイスクリーム移動販売の事業計画 PowerPoint テンプレート", "アイスクリーム移動販売の事業計画"],
    "rail-connection-startup-pitch": ["無料の鉄道乗り換え通知サービスの投資家向けピッチ PowerPoint テンプレート", "鉄道乗り換え通知サービスの投資家向けピッチ"],
    "sash-window-restoration-company-profile": ["無料の上げ下げ窓修復の会社紹介 PowerPoint テンプレート", "上げ下げ窓修復の会社紹介"],
    "stargazing-tour-marketing-plan": ["無料の星空ツアーのマーケティング計画 PowerPoint テンプレート", "星空ツアーのマーケティング計画"],
    "recess-play-kit-project-proposal": ["無料の休み時間の遊具貸出企画書 PowerPoint テンプレート", "休み時間の遊具貸出企画書"],
    "discount-leakage-sales-report": ["無料の値引きによる売上損失の分析 PowerPoint テンプレート", "値引きによる売上損失の分析"],
    "poetry-line-break-lesson": ["無料の詩の改行を学ぶ授業 PowerPoint テンプレート", "詩の改行を学ぶ授業"],
    "pottery-rim-archaeology-thesis-defense": ["無料の土器口縁部の考古学論文審査 PowerPoint テンプレート", "土器口縁部の考古学論文審査"],
    "pediatric-visit-communication-case": ["無料の小児科の対話を考える症例検討 PowerPoint テンプレート", "小児科の対話を考える症例検討"],
    "printed-organizer-fit-technology-brief": ["無料の3Dプリントのはめ合い試験 PowerPoint テンプレート", "3Dプリントのはめ合い試験"],
    "stage-makeup-continuity-portfolio": ["無料の舞台メイクの連続性を示す作品集 PowerPoint テンプレート", "舞台メイクの連続性を示す作品集"],
    "offline-sync-product-roadmap": ["無料のオフライン同期の製品ロードマップ PowerPoint テンプレート", "オフライン同期の製品ロードマップ"],
  },
  "ko": {
    "ice-cream-cart-business-plan": ["무료 아이스크림 카트 사업 계획 PowerPoint 템플릿", "아이스크림 카트 사업 계획"],
    "rail-connection-startup-pitch": ["무료 열차 환승 알림 스타트업 피치 덱 PowerPoint 템플릿", "열차 환승 알림 스타트업 피치 덱"],
    "sash-window-restoration-company-profile": ["무료 상하 미닫이창 복원 회사 소개 PowerPoint 템플릿", "상하 미닫이창 복원 회사 소개"],
    "stargazing-tour-marketing-plan": ["무료 별 관측 투어 마케팅 계획 PowerPoint 템플릿", "별 관측 투어 마케팅 계획"],
    "recess-play-kit-project-proposal": ["무료 쉬는 시간 놀이 도구 대여 제안서 PowerPoint 템플릿", "쉬는 시간 놀이 도구 대여 제안서"],
    "discount-leakage-sales-report": ["무료 매출 할인 누수 분석 보고서 PowerPoint 템플릿", "매출 할인 누수 분석 보고서"],
    "poetry-line-break-lesson": ["무료 시의 행갈이 수업 PowerPoint 템플릿", "시의 행갈이 수업"],
    "pottery-rim-archaeology-thesis-defense": ["무료 토기 구연부 고고학 논문 심사 PowerPoint 템플릿", "토기 구연부 고고학 논문 심사"],
    "pediatric-visit-communication-case": ["무료 소아 진료 의사소통 사례 PowerPoint 템플릿", "소아 진료 의사소통 사례"],
    "printed-organizer-fit-technology-brief": ["무료 3D 프린팅 맞춤 시험 PowerPoint 템플릿", "3D 프린팅 맞춤 시험"],
    "stage-makeup-continuity-portfolio": ["무료 무대 분장 연속성 포트폴리오 PowerPoint 템플릿", "무대 분장 연속성 포트폴리오"],
    "offline-sync-product-roadmap": ["무료 오프라인 동기화 제품 로드맵 PowerPoint 템플릿", "오프라인 동기화 제품 로드맵"],
  },
  "fr": {
    "ice-cream-cart-business-plan": ["Modèle PowerPoint gratuit · Plan d’affaires pour un chariot à glaces", "Plan d’affaires pour un chariot à glaces"],
    "rail-connection-startup-pitch": ["Modèle PowerPoint gratuit · Pitch de startup sur les correspondances ferroviaires", "Pitch de startup sur les correspondances ferroviaires"],
    "sash-window-restoration-company-profile": ["Modèle PowerPoint gratuit · Entreprise de restauration de fenêtres à guillotine", "Entreprise de restauration de fenêtres à guillotine"],
    "stargazing-tour-marketing-plan": ["Modèle PowerPoint gratuit · Plan marketing pour des soirées astronomiques", "Plan marketing pour des soirées astronomiques"],
    "recess-play-kit-project-proposal": ["Modèle PowerPoint gratuit · Projet de prêt de jeux de récréation", "Projet de prêt de jeux de récréation"],
    "discount-leakage-sales-report": ["Modèle PowerPoint gratuit · Rapport sur les écarts de remise", "Rapport sur les écarts de remise"],
    "poetry-line-break-lesson": ["Modèle PowerPoint gratuit · Leçon de poésie sur le passage à la ligne", "Leçon de poésie sur le passage à la ligne"],
    "pottery-rim-archaeology-thesis-defense": ["Modèle PowerPoint gratuit · Soutenance d’archéologie sur les bords de poterie", "Soutenance d’archéologie sur les bords de poterie"],
    "pediatric-visit-communication-case": ["Modèle PowerPoint gratuit · Cas de communication en pédiatrie", "Cas de communication en pédiatrie"],
    "printed-organizer-fit-technology-brief": ["Modèle PowerPoint gratuit · Essai d’ajustement en impression 3D", "Essai d’ajustement en impression 3D"],
    "stage-makeup-continuity-portfolio": ["Modèle PowerPoint gratuit · Portfolio de raccords de maquillage de scène", "Portfolio de raccords de maquillage de scène"],
    "offline-sync-product-roadmap": ["Modèle PowerPoint gratuit · Feuille de route de la synchronisation hors ligne", "Feuille de route de la synchronisation hors ligne"],
  },
  "es": {
    "ice-cream-cart-business-plan": ["Plantilla de PowerPoint gratis · Plan de negocio para un carrito de helados", "Plan de negocio para un carrito de helados"],
    "rail-connection-startup-pitch": ["Plantilla de PowerPoint gratis · Pitch de una startup de conexiones ferroviarias", "Pitch de una startup de conexiones ferroviarias"],
    "sash-window-restoration-company-profile": ["Plantilla de PowerPoint gratis · Empresa de restauración de ventanas de guillotina", "Empresa de restauración de ventanas de guillotina"],
    "stargazing-tour-marketing-plan": ["Plantilla de PowerPoint gratis · Plan de marketing de rutas astronómicas", "Plan de marketing de rutas astronómicas"],
    "recess-play-kit-project-proposal": ["Plantilla de PowerPoint gratis · Propuesta de préstamo de juegos para el recreo", "Propuesta de préstamo de juegos para el recreo"],
    "discount-leakage-sales-report": ["Plantilla de PowerPoint gratis · Informe de desviaciones en descuentos de ventas", "Informe de desviaciones en descuentos de ventas"],
    "poetry-line-break-lesson": ["Plantilla de PowerPoint gratis · Clase de poesía sobre el salto de verso", "Clase de poesía sobre el salto de verso"],
    "pottery-rim-archaeology-thesis-defense": ["Plantilla de PowerPoint gratis · Defensa de tesis sobre bordes de cerámica arqueológica", "Defensa de tesis sobre bordes de cerámica arqueológica"],
    "pediatric-visit-communication-case": ["Plantilla de PowerPoint gratis · Caso de comunicación en pediatría", "Caso de comunicación en pediatría"],
    "printed-organizer-fit-technology-brief": ["Plantilla de PowerPoint gratis · Prueba de ajuste de impresión 3D", "Prueba de ajuste de impresión 3D"],
    "stage-makeup-continuity-portfolio": ["Plantilla de PowerPoint gratis · Portafolio de continuidad de maquillaje escénico", "Portafolio de continuidad de maquillaje escénico"],
    "offline-sync-product-roadmap": ["Plantilla de PowerPoint gratis · Hoja de ruta de sincronización sin conexión", "Hoja de ruta de sincronización sin conexión"],
  },
  "ru": {
    "ice-cream-cart-business-plan": ["Бесплатный шаблон PowerPoint · Бизнес-план тележки с мороженым", "Бизнес-план тележки с мороженым"],
    "rail-connection-startup-pitch": ["Бесплатный шаблон PowerPoint · Презентация стартапа для пересадок на поездах", "Презентация стартапа для пересадок на поездах"],
    "sash-window-restoration-company-profile": ["Бесплатный шаблон PowerPoint · Компания по реставрации подъёмных окон", "Компания по реставрации подъёмных окон"],
    "stargazing-tour-marketing-plan": ["Бесплатный шаблон PowerPoint · Маркетинг туров для наблюдения за звёздами", "Маркетинг туров для наблюдения за звёздами"],
    "recess-play-kit-project-proposal": ["Бесплатный шаблон PowerPoint · Проект проката игр на переменах", "Проект проката игр на переменах"],
    "discount-leakage-sales-report": ["Бесплатный шаблон PowerPoint · Отчёт об отклонениях в скидках", "Отчёт об отклонениях в скидках"],
    "poetry-line-break-lesson": ["Бесплатный шаблон PowerPoint · Урок поэзии о переносе строки", "Урок поэзии о переносе строки"],
    "pottery-rim-archaeology-thesis-defense": ["Бесплатный шаблон PowerPoint · Защита работы по археологии венчиков керамики", "Защита работы по археологии венчиков керамики"],
    "pediatric-visit-communication-case": ["Бесплатный шаблон PowerPoint · Разбор общения на приёме у педиатра", "Разбор общения на приёме у педиатра"],
    "printed-organizer-fit-technology-brief": ["Бесплатный шаблон PowerPoint · Проверка посадки детали после 3D-печати", "Проверка посадки детали после 3D-печати"],
    "stage-makeup-continuity-portfolio": ["Бесплатный шаблон PowerPoint · Портфолио сценического грима и его преемственности", "Портфолио сценического грима и его преемственности"],
    "offline-sync-product-roadmap": ["Бесплатный шаблон PowerPoint · Дорожная карта офлайн-синхронизации", "Дорожная карта офлайн-синхронизации"],
  },
};

const localized20261211Names: Partial<Record<Locale, Record<string, [string, string]>>> = {
  "zh-CN": { "weather-map-evidence-lesson": ["免费天气图证据分析课 PowerPoint 模板", "天气图证据分析课"] },
  "zh-TW": { "weather-map-evidence-lesson": ["免費天氣圖證據分析課 PowerPoint 範本", "天氣圖證據分析課"] },
  ja: { "weather-map-evidence-lesson": ["無料の天気図と証拠分析授業 PowerPoint テンプレート", "天気図と証拠分析"] },
  ko: { "weather-map-evidence-lesson": ["무료 기상 지도 증거 분석 수업 PowerPoint 템플릿", "기상 지도 증거 분석"] },
  fr: { "weather-map-evidence-lesson": ["Modèle PowerPoint gratuit de leçon sur les cartes météo", "Leçon sur les cartes météo"] },
  es: { "weather-map-evidence-lesson": ["Plantilla PowerPoint gratis de lección sobre mapas del tiempo", "Lección sobre mapas del tiempo"] },
  ru: { "weather-map-evidence-lesson": ["Бесплатный шаблон PowerPoint для урока по погодным картам", "Урок по погодным картам"] },
};

const localized20261210Names: Partial<Record<Locale, Record<string, [string, string]>>> = {
  "zh-CN": { "food-web-field-notes-lesson": ["免费食物网野外观察课 PowerPoint 模板", "食物网观察课"] },
  "zh-TW": { "food-web-field-notes-lesson": ["免費食物網野外觀察課 PowerPoint 範本", "食物網觀察課"] },
  ja: { "food-web-field-notes-lesson": ["無料の食物網フィールドノート授業 PowerPoint テンプレート", "食物網フィールドノート"] },
  ko: { "food-web-field-notes-lesson": ["무료 먹이그물 현장 관찰 수업 PowerPoint 템플릿", "먹이그물 관찰 수업"] },
  fr: { "food-web-field-notes-lesson": ["Modèle PowerPoint gratuit de leçon sur le réseau alimentaire", "Leçon sur le réseau alimentaire"] },
  es: { "food-web-field-notes-lesson": ["Plantilla PowerPoint gratis de lección sobre redes tróficas", "Lección sobre redes tróficas"] },
  ru: { "food-web-field-notes-lesson": ["Бесплатный шаблон PowerPoint для урока о пищевых сетях", "Урок о пищевых сетях"] },
};

const localized20261209Names: Partial<Record<Locale, Record<string, [string, string]>>> = {
  "zh-CN": { "archive-metadata-ai-review-brief": ["免费馆藏元数据 AI 审核 PowerPoint 模板", "馆藏元数据 AI 审核"] },
  "zh-TW": { "archive-metadata-ai-review-brief": ["免費館藏中繼資料 AI 審核 PowerPoint 範本", "館藏中繼資料 AI 審核"] },
  ja: { "archive-metadata-ai-review-brief": ["無料のアーカイブメタデータ AI レビュー · PowerPoint", "アーカイブメタデータ AI レビュー"] },
  ko: { "archive-metadata-ai-review-brief": ["무료 아카이브 메타데이터 AI 검토 PowerPoint 템플릿", "아카이브 메타데이터 AI 검토"] },
  fr: { "archive-metadata-ai-review-brief": ["Modèle PowerPoint gratuit pour l’examen IA des métadonnées d’archives", "Examen IA des métadonnées d’archives"] },
  es: { "archive-metadata-ai-review-brief": ["Plantilla PowerPoint gratis de revisión de metadatos de archivo con IA", "Revisión de metadatos de archivo con IA"] },
  ru: { "archive-metadata-ai-review-brief": ["Бесплатный шаблон PowerPoint для проверки архивных метаданных с ИИ", "Проверка архивных метаданных с ИИ"] },
};

const localized20261208Names: Partial<Record<Locale, Record<string, [string, string]>>> = {
  "zh-CN": {
    "headache-assessment-neurology-case": ["免费头痛评估神经科临床病例 PowerPoint 模板", "头痛评估神经科病例"],
    "factory-changeover-engineering-portfolio": ["免费工厂换线工业工程作品集 PowerPoint 模板", "工厂换线工程作品集"],
  },
  "zh-TW": {
    "headache-assessment-neurology-case": ["免費頭痛評估神經科臨床病例 PowerPoint 範本", "頭痛評估神經科病例"],
    "factory-changeover-engineering-portfolio": ["免費工廠換線工業工程作品集 PowerPoint 範本", "工廠換線工程作品集"],
  },
  ja: {
    "headache-assessment-neurology-case": ["無料の頭痛評価・神経科症例 PowerPoint テンプレート", "頭痛評価の神経科症例"],
    "factory-changeover-engineering-portfolio": ["無料の工場段取り替え工業工学ポートフォリオ · PowerPoint", "工場段取り替えポートフォリオ"],
  },
  ko: {
    "headache-assessment-neurology-case": ["무료 두통 평가 신경과 임상 사례 PowerPoint 템플릿", "두통 평가 신경과 사례"],
    "factory-changeover-engineering-portfolio": ["무료 공장 교체 작업 산업공학 포트폴리오 PowerPoint 템플릿", "공장 교체 작업 포트폴리오"],
  },
  fr: {
    "headache-assessment-neurology-case": ["Modèle PowerPoint gratuit de cas neurologique sur l’évaluation des céphalées", "Cas neurologique sur les céphalées"],
    "factory-changeover-engineering-portfolio": ["Portfolio gratuit d’ingénierie industrielle sur un changement de série · PowerPoint", "Portfolio de changement de série"],
  },
  es: {
    "headache-assessment-neurology-case": ["Plantilla PowerPoint gratis de caso neurológico para evaluar cefaleas", "Caso neurológico de cefaleas"],
    "factory-changeover-engineering-portfolio": ["Portafolio gratis de ingeniería industrial sobre cambios de línea · PowerPoint", "Portafolio de cambios de línea"],
  },
  ru: {
    "headache-assessment-neurology-case": ["Бесплатный шаблон неврологического случая с оценкой головной боли · PowerPoint", "Неврологический случай: головная боль"],
    "factory-changeover-engineering-portfolio": ["Бесплатное портфолио инженера по переналадке производства · PowerPoint", "Портфолио переналадки производства"],
  },
};

const localized20261207Names: Partial<Record<Locale, Record<string, [string, string]>>> = {
  "zh-CN": {
    "podcast-platform-curation-startup-pitch": ["免费播客平台内容策展创业路演 PowerPoint 模板", "播客平台内容策展路演"],
    "commercial-rooftop-solar-service-profile": ["免费商用屋顶光伏服务公司介绍 PowerPoint 模板", "商用屋顶光伏服务公司介绍"],
  },
  "zh-TW": {
    "podcast-platform-curation-startup-pitch": ["免費播客平台內容策展新創簡報 PowerPoint 範本", "播客平台內容策展簡報"],
    "commercial-rooftop-solar-service-profile": ["免費商用屋頂太陽能服務公司介紹 PowerPoint 範本", "商用屋頂太陽能服務公司介紹"],
  },
  ja: {
    "podcast-platform-curation-startup-pitch": ["無料ポッドキャスト配信サービスのピッチ資料 · PowerPoint", "ポッドキャスト配信サービス"],
    "commercial-rooftop-solar-service-profile": ["無料商業施設向け屋上太陽光サービス会社紹介 · PowerPoint", "屋上太陽光サービス会社紹介"],
  },
  ko: {
    "podcast-platform-curation-startup-pitch": ["무료 팟캐스트 큐레이션 플랫폼 창업 발표 · PowerPoint", "팟캐스트 큐레이션 플랫폼"],
    "commercial-rooftop-solar-service-profile": ["무료 상업용 옥상 태양광 서비스 회사 소개 · PowerPoint", "옥상 태양광 서비스 회사 소개"],
  },
  fr: {
    "podcast-platform-curation-startup-pitch": ["Pitch gratuit pour une plateforme de podcasts sélectionnés · PowerPoint", "Plateforme de podcasts sélectionnés"],
    "commercial-rooftop-solar-service-profile": ["Présentation gratuite d’un service solaire pour toitures commerciales · PowerPoint", "Service solaire pour toitures commerciales"],
  },
  es: {
    "podcast-platform-curation-startup-pitch": ["Presentación gratuita de plataforma de pódcasts seleccionados · PowerPoint", "Plataforma de pódcasts seleccionados"],
    "commercial-rooftop-solar-service-profile": ["Perfil gratuito de servicio solar para cubiertas comerciales · PowerPoint", "Servicio solar para cubiertas comerciales"],
  },
  ru: {
    "podcast-platform-curation-startup-pitch": ["Бесплатная презентация платформы подкастов · PowerPoint", "Платформа подкастов"],
    "commercial-rooftop-solar-service-profile": ["Бесплатная презентация компании по солнечным системам для коммерческих крыш · PowerPoint", "Сервис солнечных систем для крыш"],
  },
};

const templateSubjects: Record<string, Record<Exclude<Locale, "en">, string>> = {
  "event-photo-booth-business-plan": {
    "zh-CN": "活动拍照亭租赁商业计划", "zh-TW": "活動拍照亭租賃商業計畫", ja: "イベント用フォトブースのレンタル事業計画", ko: "행사 포토부스 대여 사업 계획",
    fr: "Plan d’affaires de location de bornes photo", es: "Plan de negocio de alquiler de fotomatones", ru: "Бизнес-план аренды фотобудок",
  },
  "tennis-court-scheduler-startup-pitch": {
    "zh-CN": "网球赛事排程应用融资路演", "zh-TW": "網球賽事排程應用募資簡報", ja: "テニス大会日程調整アプリの投資家向けピッチ", ko: "테니스 대회 일정 관리 앱 투자 제안",
    fr: "Pitch d’une application de planification de tournois de tennis", es: "Pitch de una aplicación para programar torneos de tenis", ru: "Презентация приложения для планирования теннисных турниров",
  },
  "aquarium-maintenance-company-profile": {
    "zh-CN": "水族箱养护公司介绍", "zh-TW": "水族箱維護公司簡介", ja: "水槽メンテナンス会社の紹介", ko: "수족관 관리 업체 소개",
    fr: "Présentation d’une entreprise d’entretien d’aquariums", es: "Perfil de empresa de mantenimiento de acuarios", ru: "Презентация компании по обслуживанию аквариумов",
  },
  "roller-rink-beginner-night-marketing-plan": {
    "zh-CN": "轮滑场新手之夜营销计划", "zh-TW": "溜冰場新手之夜行銷計畫", ja: "ローラースケート初心者向けイベントの販促計画", ko: "롤러스케이트장 초보자 행사 마케팅 계획",
    fr: "Plan marketing pour une soirée d’initiation au roller", es: "Plan de marketing para una noche de iniciación al patinaje", ru: "Маркетинговый план вечера для начинающих роллеров",
  },
  "ukulele-lending-project-proposal": {
    "zh-CN": "尤克里里外借项目提案", "zh-TW": "烏克麗麗借用計畫提案", ja: "ウクレレ貸出プロジェクトの提案", ko: "우쿨렐레 대여 사업 제안",
    fr: "Projet de prêt de ukulélés", es: "Propuesta de préstamo de ukeleles", ru: "Проект проката укулеле",
  },
  "sales-quota-attainment-report": {
    "zh-CN": "销售目标达成率报告", "zh-TW": "銷售目標達成率報告", ja: "販売目標の達成率レポート", ko: "판매 목표 달성률 보고서",
    fr: "Rapport sur le taux d’atteinte des objectifs de vente", es: "Informe de cumplimiento de la cuota de ventas", ru: "Отчёт о выполнении плана продаж",
  },
  "moon-phases-light-and-view-lesson": {
    "zh-CN": "月相变化科学课", "zh-TW": "月相變化自然科學課", ja: "月の満ち欠けの理科授業", ko: "달의 위상 변화 과학 수업",
    fr: "Leçon de sciences sur les phases de la Lune", es: "Clase de ciencias sobre las fases de la Luna", ru: "Урок о фазах Луны",
  },
  "comic-sound-lettering-thesis-defense": {
    "zh-CN": "漫画拟声字设计论文答辩", "zh-TW": "漫畫擬聲字設計論文口試", ja: "漫画の描き文字に関する論文審査", ko: "만화 효과음 레터링 논문 심사",
    fr: "Soutenance sur le lettrage des onomatopées en bande dessinée", es: "Defensa de tesis sobre la rotulación de onomatopeyas en el cómic", ru: "Защита работы об оформлении звуковых эффектов в комиксах",
  },
  "smell-change-history-clinical-case": {
    "zh-CN": "嗅觉变化病史采集教学病例", "zh-TW": "嗅覺變化病史詢問教學病例", ja: "嗅覚の変化を聞き取る問診症例", ko: "후각 변화 병력 청취 교육 증례",
    fr: "Cas clinique sur l’évolution de l’odorat", es: "Caso clínico sobre cambios en el olfato", ru: "Клинический случай изменения обоняния",
  },
  "bird-call-detection-ai-review": {
    "zh-CN": "鸟鸣检测 AI 评估", "zh-TW": "鳥鳴偵測 AI 評估", ja: "鳥の鳴き声を検出する AI の評価", ko: "새소리 감지 AI 평가",
    fr: "Évaluation de la détection des chants d’oiseaux par IA", es: "Evaluación de IA para detectar cantos de aves", ru: "Оценка ИИ для обнаружения птичьих голосов",
  },
  "snail-mascot-character-design-portfolio": {
    "zh-CN": "蜗牛吉祥物角色设计作品集", "zh-TW": "蝸牛吉祥物角色設計作品集", ja: "カタツムリのマスコットデザイン作品集", ko: "달팽이 마스코트 디자인 포트폴리오",
    fr: "Portfolio de création d’une mascotte escargot", es: "Portafolio de diseño de una mascota caracol", ru: "Портфолио дизайна персонажа-улитки",
  },
  "save-for-later-cart-product-roadmap": {
    "zh-CN": "购物车稍后购买功能路线图", "zh-TW": "購物車稍後購買功能藍圖", ja: "カートの「あとで買う」機能のロードマップ", ko: "장바구니 나중에 구매 기능 로드맵",
    fr: "Feuille de route de la fonction « Garder pour plus tard »", es: "Hoja de ruta de la función «Guardar para después»", ru: "Дорожная карта функции «Отложить на потом»",
  },
  "indoor-mini-golf-business-plan": {
    "zh-CN": "室内迷你高尔夫商业计划", "zh-TW": "室內迷你高爾夫商業計畫", ja: "屋内ミニゴルフ場の事業計画", ko: "실내 미니 골프장 사업 계획",
    fr: "Plan d’affaires pour un minigolf couvert", es: "Plan de negocio para un minigolf cubierto", ru: "Бизнес-план крытого мини-гольфа",
  },
  "airport-lost-luggage-startup-pitch": {
    "zh-CN": "机场行李找回创业路演", "zh-TW": "機場行李協尋創業簡報", ja: "空港の手荷物捜索サービスの事業提案", ko: "공항 수하물 찾기 스타트업 투자 제안",
    fr: "Pitch de startup pour retrouver les bagages à l’aéroport", es: "Presentación de una startup de localización de equipaje", ru: "Презентация стартапа по поиску багажа в аэропорту",
  },
  "office-relocation-company-profile": {
    "zh-CN": "办公室搬迁公司介绍", "zh-TW": "辦公室搬遷公司簡介", ja: "オフィス移転会社の紹介", ko: "사무실 이전 업체 소개",
    fr: "Présentation d’une entreprise de déménagement de bureaux", es: "Perfil de empresa de mudanzas de oficinas", ru: "Презентация компании по переезду офисов",
  },
  "kite-festival-workshop-marketing-plan": {
    "zh-CN": "风筝节亲子工坊营销计划", "zh-TW": "風箏節親子工作坊行銷計畫", ja: "凧まつりの親子教室の集客計画", ko: "연 축제 가족 체험 행사 홍보 계획",
    fr: "Plan marketing pour un atelier de festival de cerfs-volants", es: "Plan de marketing para un taller en un festival de cometas", ru: "Маркетинговый план мастерской на фестивале воздушных змеев",
  },
  "campus-bike-pump-station-proposal": {
    "zh-CN": "校园自行车打气站项目提案", "zh-TW": "校園自行車打氣站計畫提案", ja: "学内の自転車用空気入れ設置計画", ko: "교내 자전거 공기 주입소 설치 제안",
    fr: "Projet de station de gonflage pour vélos sur le campus", es: "Proyecto de estación de inflado de bicicletas en el campus", ru: "Проект велонасосной станции в кампусе",
  },
  "new-vs-returning-customer-sales-report": {
    "zh-CN": "新老客户销售额对比报告", "zh-TW": "新舊客戶銷售額比較報告", ja: "新規顧客とリピーターの売上比較", ko: "신규 고객과 재구매 고객 매출 비교 보고서",
    fr: "Rapport des ventes aux nouveaux clients et aux clients fidèles", es: "Informe de ventas a clientes nuevos y recurrentes", ru: "Отчёт о продажах новым и постоянным клиентам",
  },
  "closed-compound-words-english-lesson": {
    "zh-CN": "英语合成词连写课", "zh-TW": "英文複合字連寫教案", ja: "英語の一語で書く複合語の授業", ko: "붙여 쓰는 영어 합성어 수업",
    fr: "Leçon d’anglais sur les mots composés soudés", es: "Clase de inglés sobre palabras compuestas sin espacio", ru: "Урок английского о сложных словах со слитным написанием",
  },
  "dance-stage-entrances-thesis-defense": {
    "zh-CN": "舞蹈登场方位研究论文答辩", "zh-TW": "舞蹈出場方位研究論文口試", ja: "舞台への登場位置を扱う舞踊研究の論文審査", ko: "무용수의 무대 등장 방향에 관한 논문 심사",
    fr: "Soutenance sur les entrées en scène en danse", es: "Defensa de tesis sobre las entradas en escena en danza", ru: "Защита работы о выходах танцовщиков на сцену",
  },
  "interpreter-assisted-history-clinical-case": {
    "zh-CN": "口译协助病史采集教学病例", "zh-TW": "口譯協助病史詢問教學病例", ja: "通訳を介した問診の教育症例", ko: "통역을 통한 병력 청취 교육 사례",
    fr: "Cas clinique sur l’entretien avec interprète", es: "Caso clínico de anamnesis con intérprete", ru: "Учебный случай сбора анамнеза с переводчиком",
  },
  "near-duplicate-photo-ai-review": {
    "zh-CN": "AI 近重复照片检测评估", "zh-TW": "AI 相似照片偵測評估", ja: "AIによる類似写真検出の評価", ko: "AI 유사 사진 탐지 평가",
    fr: "Évaluation de la détection de photos quasi identiques par IA", es: "Evaluación de IA para detectar fotos casi duplicadas", ru: "Оценка ИИ для поиска почти одинаковых фотографий",
  },
  "pop-up-book-paper-engineering-portfolio": {
    "zh-CN": "立体书纸艺设计作品集", "zh-TW": "立體書紙藝設計作品集", ja: "飛び出す絵本のデザイン作品集", ko: "팝업북 종이 공예 디자인 포트폴리오",
    fr: "Portfolio de création de livres animés en papier", es: "Portafolio de diseño de libros desplegables", ru: "Портфолио дизайнера книжек-панорам",
  },
  "reader-dark-mode-product-roadmap": {
    "zh-CN": "阅读应用深色模式产品路线图", "zh-TW": "閱讀應用程式深色模式產品藍圖", ja: "読書アプリのダークモード開発ロードマップ", ko: "독서 앱 다크 모드 제품 로드맵",
    fr: "Feuille de route du mode sombre d’une liseuse", es: "Hoja de ruta del modo oscuro de una aplicación de lectura", ru: "План внедрения тёмной темы в приложении для чтения",
  },
  "walk-in-barbershop-business-plan": {
    "zh-CN": "免预约理发店商业计划", "zh-TW": "免預約理髮店商業計畫", ja: "予約不要の理容店の事業計画", ko: "예약 없이 방문하는 이발소 사업 계획",
    fr: "Plan d’affaires pour un salon de barbier sans rendez-vous", es: "Plan de negocio para una barbería sin cita", ru: "Бизнес-план барбершопа без предварительной записи",
  },
  "restaurant-bill-splitting-app-pitch": {
    "zh-CN": "餐厅分账应用创业路演", "zh-TW": "餐廳分帳應用程式創業簡報", ja: "飲食店向け割り勘アプリの事業提案", ko: "식당 더치페이 앱 투자 제안",
    fr: "Pitch d’une application de partage de l’addition au restaurant", es: "Presentación de una aplicación para dividir la cuenta en restaurantes", ru: "Презентация приложения для разделения счёта в ресторане",
  },
  "office-plant-leasing-company-profile": {
    "zh-CN": "办公室绿植租赁公司介绍", "zh-TW": "辦公室植栽租賃公司簡介", ja: "オフィス向け観葉植物レンタル会社の紹介", ko: "사무실 식물 대여 업체 소개",
    fr: "Présentation d’une entreprise de location de plantes de bureau", es: "Perfil de empresa de alquiler de plantas para oficinas", ru: "Презентация компании по аренде растений для офиса",
  },
  "short-film-submissions-marketing-plan": {
    "zh-CN": "短片电影节征片营销计划", "zh-TW": "短片影展徵件行銷計畫", ja: "短編映画祭の作品募集プロモーション計画", ko: "단편 영화제 출품작 모집 홍보 계획",
    fr: "Plan de communication pour un appel à courts métrages", es: "Plan de difusión de una convocatoria de cortometrajes", ru: "План продвижения открытого конкурса короткометражных фильмов",
  },
  "park-trail-map-redesign-proposal": {
    "zh-CN": "公园步道地图改版项目提案", "zh-TW": "公園步道地圖改版計畫提案", ja: "公園の散策マップ改訂提案", ko: "공원 산책로 지도 개선 제안",
    fr: "Projet de refonte de la carte des sentiers d’un parc", es: "Propuesta de rediseño del mapa de senderos de un parque", ru: "Проект обновления карты парковых троп",
  },
  "hourly-retail-sales-report": {
    "zh-CN": "零售门店分时销售报告", "zh-TW": "零售門市分時銷售報告", ja: "小売店の時間帯別売上レポート", ko: "소매점 시간대별 매출 보고서",
    fr: "Rapport des ventes en magasin par heure", es: "Informe de ventas en tienda por hora", ru: "Отчёт о почасовых продажах в магазине",
  },
  "polygon-sorting-math-lesson": {
    "zh-CN": "多边形分类数学课", "zh-TW": "多邊形分類數學課", ja: "多角形を見分ける算数の授業", ko: "다각형 분류 수학 수업",
    fr: "Leçon de mathématiques sur le classement des polygones", es: "Clase de matemáticas sobre clasificación de polígonos", ru: "Урок математики о классификации многоугольников",
  },
  "poetic-refrain-thesis-defense": {
    "zh-CN": "诗歌叠句研究论文答辩", "zh-TW": "詩歌疊句研究論文口試", ja: "詩のリフレインに関する論文審査", ko: "시의 후렴구 연구 논문 심사",
    fr: "Soutenance de mémoire sur le refrain en poésie", es: "Defensa de tesis sobre el estribillo en la poesía", ru: "Защита работы о рефрене в поэзии",
  },
  "post-fracture-home-access-clinical-case": {
    "zh-CN": "骨折后居家出入访谈教学病例", "zh-TW": "骨折後居家出入訪談教學病例", ja: "骨折後の自宅への出入りを聞き取る教育症例", ko: "골절 후 주거지 출입 환경 면담 교육 사례",
    fr: "Cas clinique sur l’accès au domicile après une fracture", es: "Caso clínico sobre el acceso al domicilio tras una fractura", ru: "Учебный клинический случай о доступе в жильё после перелома",
  },
  "text-to-speech-pronunciation-ai-review": {
    "zh-CN": "AI 语音合成发音评估", "zh-TW": "AI 語音合成發音評估", ja: "AI音声合成の発音評価", ko: "AI 음성 합성 발음 평가",
    fr: "Évaluation de la prononciation en synthèse vocale par IA", es: "Evaluación de la pronunciación en la síntesis de voz con IA", ru: "Оценка произношения при синтезе речи с помощью ИИ",
  },
  "millinery-hat-design-portfolio": {
    "zh-CN": "帽饰设计作品集", "zh-TW": "帽飾設計作品集", ja: "帽子デザインのポートフォリオ", ko: "모자 디자인 포트폴리오",
    fr: "Portfolio de création de chapeaux", es: "Portafolio de diseño de sombreros", ru: "Портфолио дизайнера шляп",
  },
  "email-undo-send-product-roadmap": {
    "zh-CN": "邮件撤销发送功能路线图", "zh-TW": "郵件取消傳送功能藍圖", ja: "メール送信取り消し機能のロードマップ", ko: "이메일 발송 취소 기능 로드맵",
    fr: "Feuille de route pour l’annulation de l’envoi d’un e-mail", es: "Hoja de ruta para deshacer el envío de correos", ru: "План разработки функции отмены отправки писем",
  },
  "self-service-car-wash-business-plan": {
    "zh-CN": "自助洗车场商业计划", "zh-TW": "自助洗車場商業計畫", ja: "セルフ洗車場の事業計画", ko: "셀프 세차장 사업 계획",
    fr: "Plan d’affaires pour une station de lavage en libre-service", es: "Plan de negocio de un autolavado de autoservicio", ru: "Бизнес-план автомойки самообслуживания",
  },
  "umbrella-sharing-startup-pitch": {
    "zh-CN": "共享雨伞创业路演", "zh-TW": "共享雨傘創業募資簡報", ja: "傘シェアリング事業の投資家向けピッチ", ko: "우산 공유 서비스 투자 제안",
    fr: "Pitch d’un service de parapluies partagés", es: "Presentación para inversores de un servicio de paraguas compartidos", ru: "Презентация сервиса проката зонтов для инвесторов",
  },
  "custom-sneaker-studio-company-profile": {
    "zh-CN": "球鞋手绘定制工作室介绍", "zh-TW": "手繪球鞋客製工作室簡介", ja: "スニーカーペイント工房の会社紹介", ko: "운동화 커스텀 스튜디오 소개",
    fr: "Présentation d’un atelier de personnalisation de baskets", es: "Perfil de un estudio de zapatillas personalizadas", ru: "Презентация студии росписи кроссовок",
  },
  "popcorn-flavor-vote-marketing-plan": {
    "zh-CN": "爆米花口味投票营销计划", "zh-TW": "爆米花口味票選行銷計畫", ja: "ポップコーンの味を選ぶ投票キャンペーン企画", ko: "팝콘 맛 투표 마케팅 계획",
    fr: "Plan marketing pour élire un parfum de pop-corn", es: "Plan de marketing para votar el sabor de las palomitas", ru: "Маркетинговый план голосования за вкус попкорна",
  },
  "public-bottle-refill-station-proposal": {
    "zh-CN": "公共饮水补给站项目提案", "zh-TW": "公共飲水補給站計畫提案", ja: "公共給水スポットの設置提案", ko: "공공 물병 급수대 설치 제안",
    fr: "Projet de fontaine publique pour remplir les gourdes", es: "Propuesta de fuente pública para rellenar botellas", ru: "Проект установки питьевого фонтанчика для наполнения бутылок",
  },
  "price-volume-variance-sales-report": {
    "zh-CN": "销售收入量价差异分析报告", "zh-TW": "銷售收入量價差異分析報告", ja: "売上高の価格差異・数量差異分析レポート", ko: "매출 가격 및 판매량 차이 분석 보고서",
    fr: "Rapport sur les effets prix et volume sur les ventes", es: "Informe de ventas por variación de precio y volumen", ru: "Отчёт о влиянии цены и объёма продаж на выручку",
  },
  "plane-mirror-reflection-science-lesson": {
    "zh-CN": "平面镜反射科学课", "zh-TW": "平面鏡反射自然課", ja: "平面鏡による光の反射の授業", ko: "평면거울의 빛 반사 과학 수업",
    fr: "Cours sur la réflexion de la lumière par un miroir plan", es: "Clase de reflexión de la luz en un espejo plano", ru: "Урок об отражении света от плоского зеркала",
  },
  "negative-space-abstract-art-thesis-defense": {
    "zh-CN": "抽象艺术中的负空间论文答辩", "zh-TW": "抽象藝術中的負空間論文口試", ja: "抽象芸術のネガティブスペースに関する論文発表", ko: "추상 미술의 여백에 관한 논문 심사 발표",
    fr: "Soutenance sur l’espace négatif en art abstrait", es: "Defensa de tesis sobre el espacio negativo en el arte abstracto", ru: "Защита работы о негативном пространстве в абстрактном искусстве",
  },
  "knee-pain-laterality-clinical-case": {
    "zh-CN": "膝痛侧别记录临床病例讨论", "zh-TW": "膝痛側別紀錄臨床個案討論", ja: "膝痛の左右の記録をめぐる症例検討", ko: "무릎 통증의 좌우 기록에 관한 임상 사례",
    fr: "Cas clinique sur la latéralité d’une douleur au genou", es: "Caso clínico sobre la lateralidad del dolor de rodilla", ru: "Клинический разбор уточнения стороны боли в колене",
  },
  "text-to-image-spatial-prompt-evaluation": {
    "zh-CN": "文生图 AI 空间关系提示词评测", "zh-TW": "文字生成圖片 AI 空間關係提示詞評測", ja: "画像生成AIの位置関係プロンプト評価", ko: "이미지 생성 AI의 공간 관계 프롬프트 평가",
    fr: "Évaluation des consignes spatiales en génération d’images par IA", es: "Evaluación de instrucciones espaciales para generar imágenes con IA", ru: "Оценка пространственных подсказок для генерации изображений с помощью ИИ",
  },
  "vinyl-record-sleeve-design-portfolio": {
    "zh-CN": "黑胶唱片封套设计作品集", "zh-TW": "黑膠唱片封套設計作品集", ja: "レコードジャケットデザインの作品集", ko: "바이닐 레코드 재킷 디자인 포트폴리오",
    fr: "Portfolio de pochettes de disques vinyles", es: "Portafolio de diseño de fundas de vinilo", ru: "Портфолио дизайна конвертов для виниловых пластинок",
  },
  "continue-watching-product-roadmap": {
    "zh-CN": "视频跨设备续播产品路线图", "zh-TW": "影片跨裝置續播產品藍圖", ja: "デバイス間の動画再生引き継ぎロードマップ", ko: "기기 간 동영상 이어보기 제품 로드맵",
    fr: "Feuille de route pour la reprise de lecture entre appareils", es: "Hoja de ruta para reanudar vídeos en otro dispositivo", ru: "Дорожная карта продолжения просмотра на другом устройстве",
  },
  "wedding-cake-studio-business-plan": {
    "zh-CN": "婚礼蛋糕工作室商业计划", "zh-TW": "婚禮蛋糕工作室商業計畫", ja: "ウェディングケーキ工房の事業計画", ko: "웨딩 케이크 공방 사업 계획",
    fr: "Plan d’affaires pour un atelier de gâteaux de mariage", es: "Plan de negocio de un taller de tartas de boda", ru: "Бизнес-план мастерской свадебных тортов",
  },
  "live-qa-queue-startup-pitch": {
    "zh-CN": "线上活动问答排队工具融资路演", "zh-TW": "線上活動問答排隊工具募資簡報", ja: "オンライン質疑応答の順番管理ツールの投資家向けピッチ", ko: "온라인 행사 질의응답 순서 관리 서비스 투자 제안",
    fr: "Pitch d’un outil de gestion de la parole en ligne", es: "Pitch de una aplicación para gestionar turnos de preguntas en directo", ru: "Презентация стартапа по управлению очередью вопросов в эфире",
  },
  "honey-packing-company-profile": {
    "zh-CN": "蜂蜜分装公司介绍", "zh-TW": "蜂蜜分裝公司簡介", ja: "はちみつ瓶詰め会社の紹介", ko: "꿀 소분 포장 회사 소개",
    fr: "Présentation d’une entreprise de mise en pot de miel", es: "Perfil de una empresa de envasado de miel", ru: "Презентация компании по фасовке мёда",
  },
  "paddleboard-demo-marketing-plan": {
    "zh-CN": "桨板体验活动营销计划", "zh-TW": "立槳體驗活動行銷計畫", ja: "パドルボードの店頭体験会の販促計画", ko: "패들보드 체험 행사 마케팅 계획",
    fr: "Plan marketing pour une démonstration de paddles", es: "Plan de marketing para una demostración de tablas de paddle surf", ru: "Маркетинговый план показа сапбордов",
  },
  "street-parklet-seating-proposal": {
    "zh-CN": "街边口袋公园座椅项目提案", "zh-TW": "街邊微型公園座椅專案提案", ja: "パークレットのベンチ設置に向けた調査提案", ko: "도로변 파클렛 벤치 설치 제안",
    fr: "Projet de placette avec bancs en bord de rue", es: "Propuesta de un espacio de descanso en la calle", ru: "Проект уличной площадки со скамейками",
  },
  "open-order-backlog-sales-report": {
    "zh-CN": "销售未交订单积压报告", "zh-TW": "銷售未交訂單積壓報告", ja: "受注残の営業報告", ko: "미출하 수주 잔량 영업 보고서",
    fr: "Rapport des ventes sur le carnet de commandes en attente", es: "Informe de ventas sobre pedidos pendientes", ru: "Отчёт о продажах и невыполненных заказах",
  },
  "regrouping-ones-and-tens-lesson": {
    "zh-CN": "个位与十位换算数学课", "zh-TW": "個位與十位的換算數學課", ja: "一の位と十の位の繰り上がり授業", ko: "일의 자리와 십의 자리 묶어 세기 수업",
    fr: "Leçon sur les échanges entre unités et dizaines", es: "Lección sobre agrupación de unidades y decenas", ru: "Урок математики по группировке единиц в десятки",
  },
  "shopfront-symmetry-thesis-defense": {
    "zh-CN": "店面立面对称性论文答辩", "zh-TW": "店面立面對稱性論文口試", ja: "店舗ファサードの対称性に関する論文発表", ko: "상점 입면 대칭성 논문 심사",
    fr: "Soutenance sur la symétrie des devantures", es: "Defensa de tesis sobre la simetría de las fachadas comerciales", ru: "Защита работы о симметрии витрин и входов",
  },
  "cough-onset-history-clinical-case": {
    "zh-CN": "咳嗽起病时间问诊病例", "zh-TW": "咳嗽發作時間問診病例", ja: "咳の発症時期を聞き取る症例検討", ko: "기침 시작 시점 문진 증례",
    fr: "Cas clinique sur la date d’apparition d’une toux", es: "Caso clínico sobre el inicio de la tos", ru: "Клинический разбор времени появления кашля",
  },
  "receipt-ocr-decimal-evaluation": {
    "zh-CN": "小票 OCR 小数点识别评测", "zh-TW": "收據 OCR 小數點辨識評測", ja: "レシートOCRの小数点認識評価", ko: "영수증 OCR 소수점 인식 평가",
    fr: "Évaluation de la reconnaissance du séparateur décimal sur les tickets par OCR", es: "Evaluación del reconocimiento del separador decimal por OCR en recibos", ru: "Оценка распознавания десятичной точки на чеках методом OCR",
  },
  "neon-sign-design-portfolio": {
    "zh-CN": "霓虹灯招牌设计作品集", "zh-TW": "霓虹燈招牌設計作品集", ja: "ネオンサインのデザイン作品集", ko: "네온 간판 디자인 포트폴리오",
    fr: "Portfolio de création d’enseignes au néon", es: "Portafolio de diseño de letreros de neón", ru: "Портфолио дизайна неоновых вывесок",
  },
  "gift-wrap-checkout-product-roadmap": {
    "zh-CN": "结账礼品包装功能产品路线图", "zh-TW": "結帳禮品包裝功能產品路線圖", ja: "決済時のギフト包装機能のロードマップ", ko: "결제 시 선물 포장 기능 제품 로드맵",
    fr: "Feuille de route de l’option cadeau à la commande", es: "Hoja de ruta del envoltorio de regalo al pagar", ru: "План развития функции подарочной упаковки при оформлении заказа",
  },
  "indoor-rowing-studio-business-plan": {
    "zh-CN": "室内划船健身工作室商业计划", "zh-TW": "室內划船健身工作室商業計畫", ja: "インドアローイングスタジオの事業計画", ko: "실내 조정 스튜디오 사업 계획",
    fr: "Plan d’affaires pour un studio d’aviron en salle", es: "Plan de negocio de un estudio de remo en sala", ru: "Бизнес-план студии гребли на тренажёрах",
  },
  "reading-buddy-app-startup-pitch": {
    "zh-CN": "结伴阅读应用创业路演", "zh-TW": "結伴閱讀應用程式創業簡報", ja: "読書仲間と使うアプリの起業ピッチ", ko: "독서 친구 앱 창업 피치덱",
    fr: "Présentation aux investisseurs d’une application de lecture en binôme", es: "Presentación para inversores de una app de lectura en pareja", ru: "Презентация стартапа по совместному чтению",
  },
  "modular-sofa-manufacturer-company-profile": {
    "zh-CN": "模块化沙发制造商简介", "zh-TW": "模組化沙發製造商簡介", ja: "モジュールソファメーカーの会社案内", ko: "모듈형 소파 제조사 소개",
    fr: "Profil d’un fabricant de canapés modulaires", es: "Perfil de un fabricante de sofás modulares", ru: "Профиль производителя модульных диванов",
  },
  "evening-decaf-coffee-marketing-plan": {
    "zh-CN": "晚间低因咖啡营销计划", "zh-TW": "晚間低咖啡因咖啡行銷計畫", ja: "夜のデカフェ販促計画", ko: "저녁 디카페인 커피 마케팅 계획",
    fr: "Plan marketing du café décaféiné en soirée", es: "Plan de marketing de café descafeinado para la noche", ru: "План продвижения кофе без кофеина в вечерние часы",
  },
  "courtyard-piano-concert-project-proposal": {
    "zh-CN": "庭院钢琴音乐会项目提案", "zh-TW": "庭院鋼琴音樂會企劃案", ja: "中庭ピアノコンサートの企画書", ko: "야외 안뜰 피아노 공연 기획안",
    fr: "Projet de récital de piano dans une cour", es: "Propuesta de concierto de piano en un patio", ru: "Проект фортепианного концерта во дворе",
  },
  "retail-stockout-sales-report": {
    "zh-CN": "零售缺货销售报告", "zh-TW": "零售缺貨銷售報告", ja: "小売店の欠品と販売状況の報告", ko: "소매점 품절 및 판매 보고서",
    fr: "Rapport des ventes en cas de rupture de stock", es: "Informe de ventas ante faltas de existencias", ru: "Отчёт о розничных продажах при отсутствии товара",
  },
  "magnetic-poles-prediction-lesson": {
    "zh-CN": "磁极相吸与相斥科学课", "zh-TW": "磁極相吸與相斥自然課", ja: "磁石の極と引き合う力・反発する力の授業", ko: "자석의 두 극과 인력·척력 과학 수업",
    fr: "Cours de sciences sur les pôles magnétiques", es: "Clase de ciencias sobre los polos magnéticos", ru: "Урок о полюсах магнитов",
  },
  "letter-closings-punctuation-thesis-defense": {
    "zh-CN": "书信结语标点研究论文答辩", "zh-TW": "書信結語標點研究論文口試", ja: "手紙の結びの句読点に関する論文発表", ko: "편지 맺음말 문장부호 연구 논문 심사",
    fr: "Soutenance sur la ponctuation des formules finales dans les lettres", es: "Defensa de tesis sobre la puntuación en las despedidas de las cartas", ru: "Защита работы о пунктуации в заключительных формулах писем",
  },
  "abdominal-pain-pattern-clinical-case": {
    "zh-CN": "腹痛变化规律问诊病例", "zh-TW": "腹痛變化規律問診病例", ja: "腹痛の変化を聞き取る症例検討", ko: "복통 양상 문진 증례",
    fr: "Cas clinique sur l’évolution des douleurs abdominales", es: "Caso clínico sobre los cambios del dolor abdominal", ru: "Клинический разбор характера боли в животе",
  },
  "order-cancellation-intent-ai-review": {
    "zh-CN": "AI 订单取消意图识别评测", "zh-TW": "AI 訂單取消意圖辨識評測", ja: "AIによる注文キャンセルの意図判定の評価", ko: "AI 주문 취소 의도 분류 평가",
    fr: "Évaluation par IA de l’intention d’annuler une commande", es: "Evaluación de la detección por IA de la intención de cancelar un pedido", ru: "Оценка распознавания намерения отменить заказ с помощью ИИ",
  },
  "reversible-stage-cape-costume-portfolio": {
    "zh-CN": "双面舞台披风服装设计作品集", "zh-TW": "雙面舞台披風服裝設計作品集", ja: "リバーシブルマントの舞台衣装デザイン作品集", ko: "양면 무대 망토 의상 디자인 포트폴리오",
    fr: "Portfolio de costumes de scène avec cape réversible", es: "Portafolio de vestuario escénico con capa reversible", ru: "Портфолио сценических костюмов с двусторонним плащом",
  },
  "photo-crop-tool-product-roadmap": {
    "zh-CN": "照片裁剪工具产品路线图", "zh-TW": "相片裁切工具產品路線圖", ja: "写真の切り抜き機能の製品ロードマップ", ko: "사진 자르기 도구 제품 로드맵",
    fr: "Feuille de route de l’outil de recadrage photo", es: "Hoja de ruta de la herramienta de recorte de fotos", ru: "План развития инструмента кадрирования фотографий",
  },
  "oyster-mushroom-farm-business-plan": {
    "zh-CN": "平菇种植与餐厅供货商业计划", "zh-TW": "蠔菇栽培與餐廳供貨商業計畫", ja: "ヒラタケ農園の飲食店向け販売事業計画", ko: "느타리버섯 농장 식당 납품 사업 계획",
    fr: "Plan d’affaires pour la culture de pleurotes", es: "Plan de negocio de cultivo de setas de ostra", ru: "Бизнес-план фермы по выращиванию вешенок",
  },
  "returned-ticket-waitlist-startup-pitch": {
    "zh-CN": "退票候补应用创业路演", "zh-TW": "退票候補應用程式募資簡報", ja: "キャンセル待ちチケットアプリの投資家向けピッチ", ko: "취소표 대기 앱 투자 제안",
    fr: "Pitch d’une application de liste d’attente pour les spectacles", es: "Pitch de una app de lista de espera para entradas devueltas", ru: "Презентация стартапа по перепродаже возвращённых билетов",
  },
  "watch-strap-maker-company-profile": {
    "zh-CN": "定制表带工作室介绍", "zh-TW": "客製錶帶工作室簡介", ja: "オーダーメイド時計ベルト工房の会社紹介", ko: "맞춤 시계줄 공방 소개",
    fr: "Présentation d’un atelier de bracelets de montre", es: "Presentación de un taller de correas de reloj", ru: "Презентация мастерской часовых ремешков",
  },
  "beach-sunglasses-try-on-marketing-plan": {
    "zh-CN": "海滨太阳镜试戴营销计划", "zh-TW": "海濱太陽眼鏡試戴行銷計畫", ja: "海辺のサングラス試着キャンペーン企画", ko: "해변 선글라스 착용 체험 마케팅 계획",
    fr: "Plan marketing pour un essayage de lunettes de soleil", es: "Plan de marketing para probar gafas de sol en la playa", ru: "План продвижения примерки солнцезащитных очков",
  },
  "pier-fishing-line-collection-proposal": {
    "zh-CN": "码头废弃钓线收集项目提案", "zh-TW": "碼頭廢棄釣線回收計畫提案", ja: "桟橋での釣り糸回収プロジェクト提案", ko: "부두 폐낚싯줄 수거 사업 제안",
    fr: "Projet de collecte de fils de pêche sur la jetée", es: "Proyecto de recogida de sedales en el muelle", ru: "Проект сбора использованной лески на причале",
  },
  "store-footfall-conversion-sales-report": {
    "zh-CN": "门店客流转化率销售报告", "zh-TW": "門市來客轉換率銷售報告", ja: "店舗の来店者数と購買率の売上報告", ko: "매장 방문객 구매 전환율 매출 보고서",
    fr: "Rapport de ventes sur la conversion des visites en magasin", es: "Informe de ventas y conversión de visitas en tienda", ru: "Отчёт о продажах и конверсии посетителей магазина",
  },
  "silent-e-vowel-phonics-lesson": {
    "zh-CN": "英语词尾不发音的 e 自然拼读课", "zh-TW": "英語字尾不發音的 e 自然發音課", ja: "語末のサイレントeを学ぶフォニックス授業", ko: "단어 끝 묵음 e 파닉스 수업",
    fr: "Leçon de phonétique anglaise sur le e final muet", es: "Clase de fonética sobre la e final muda en inglés", ru: "Урок английской фонетики о немой e в конце слова",
  },
  "stone-bridge-arch-count-thesis-defense": {
    "zh-CN": "石桥立面拱孔计数论文答辩", "zh-TW": "石橋立面拱孔計數論文答辯", ja: "石橋の立面図におけるアーチ数の学位論文発表", ko: "석교 입면도의 아치 수 분석 논문 심사",
    fr: "Soutenance sur le dénombrement des arches de ponts en pierre", es: "Defensa de tesis sobre el recuento de arcos en puentes de piedra", ru: "Защита диссертации о подсчёте арок каменных мостов",
  },
  "neck-pain-work-activity-clinical-case": {
    "zh-CN": "工作场景下颈痛问诊病例", "zh-TW": "工作情境下頸痛問診病例", ja: "仕事中の首の痛みに関する問診症例", ko: "근무 중 목 통증 문진 증례",
    fr: "Cas clinique sur les douleurs cervicales au travail", es: "Caso clínico de dolor de cuello en el trabajo", ru: "Клинический разбор боли в шее на работе",
  },
  "piano-note-transcription-ai-review": {
    "zh-CN": "AI 钢琴音符转录评估", "zh-TW": "AI 鋼琴音符轉錄評估", ja: "AIによるピアノ採譜の評価", ko: "AI 피아노 자동 채보 평가",
    fr: "Évaluation de la transcription de piano par IA", es: "Evaluación de la transcripción de piano con IA", ru: "Оценка распознавания фортепианных нот с помощью ИИ",
  },
  "tufted-tiger-rug-design-portfolio": {
    "zh-CN": "簇绒老虎地毯设计作品集", "zh-TW": "簇絨老虎地毯設計作品集", ja: "トラを描いたタフティングラグの作品集", ko: "호랑이 터프팅 러그 디자인 포트폴리오",
    fr: "Portfolio de tapis tuftés à motif de tigre", es: "Portafolio de alfombras de tigre con técnica de tufting", ru: "Портфолио тафтинговых ковров с тигром",
  },
  "recipe-serving-scaler-product-roadmap": {
    "zh-CN": "食谱份量换算功能产品路线图", "zh-TW": "食譜份量換算功能產品路線圖", ja: "レシピの人数別分量換算機能のロードマップ", ko: "레시피 인분 조절 기능 제품 로드맵",
    fr: "Feuille de route du calcul des portions dans une recette", es: "Hoja de ruta para ajustar las raciones de una receta", ru: "Дорожная карта пересчёта ингредиентов по числу порций",
  },
  "dance-studio-rental-business-plan": {
    "zh-CN": "舞蹈排练室出租商业计划", "zh-TW": "舞蹈排練室出租商業計畫", ja: "ダンススタジオのレンタル事業計画", ko: "댄스 연습실 대여 사업 계획",
    fr: "Plan d’affaires pour la location d’un studio de danse", es: "Plan de negocio de alquiler de un estudio de danza", ru: "Бизнес-план аренды танцевальной студии",
  },
  "dog-walker-key-handoff-startup-pitch": {
    "zh-CN": "遛狗服务钥匙交接应用融资路演", "zh-TW": "遛狗服務鑰匙交接應用程式募資簡報", ja: "犬の散歩代行向け鍵受け渡しアプリの資金調達ピッチ", ko: "반려견 산책 대행 열쇠 인계 앱 투자 제안서",
    fr: "Présentation aux investisseurs d’une application de remise de clés pour promeneurs de chiens", es: "Presentación de una aplicación de entrega de llaves para paseadores de perros", ru: "Презентация приложения для передачи ключей при выгуле собак",
  },
  "custom-chocolate-medallion-company-profile": {
    "zh-CN": "定制巧克力徽章企业介绍", "zh-TW": "客製巧克力徽章企業簡介", ja: "オーダーメイドのチョコレートメダル工房の会社紹介", ko: "맞춤 초콜릿 메달 공방 회사 소개",
    fr: "Présentation d’un atelier de médaillons en chocolat sur mesure", es: "Perfil de un taller de medallones de chocolate personalizados", ru: "Презентация мастерской шоколадных медальонов на заказ",
  },
  "winter-mitten-trade-in-marketing-plan": {
    "zh-CN": "冬季连指手套以旧换新营销计划", "zh-TW": "冬季連指手套舊換新行銷計畫", ja: "冬のミトン下取りキャンペーン企画", ko: "겨울 벙어리장갑 보상 판매 마케팅 계획",
    fr: "Plan marketing de reprise de moufles en hiver", es: "Plan de marketing para el canje de manoplas de invierno", ru: "План зимней акции по обмену варежек",
  },
  "bike-in-outdoor-cinema-project-proposal": {
    "zh-CN": "骑行露天电影之夜项目提案", "zh-TW": "單車露天電影之夜專案提案", ja: "自転車で集まる野外上映会の企画提案", ko: "자전거 야외 영화 상영회 기획 제안서",
    fr: "Projet de cinéma en plein air à vélo", es: "Propuesta de cine al aire libre en bicicleta", ru: "Проект велокинотеатра под открытым небом",
  },
  "planter-size-mix-sales-report": {
    "zh-CN": "花盆各尺寸销量占比报告", "zh-TW": "花盆各尺寸銷量占比報告", ja: "植木鉢のサイズ別販売構成レポート", ko: "화분 크기별 판매 비중 보고서",
    fr: "Rapport sur les ventes de pots de fleurs par taille", es: "Informe de ventas de macetas por tamaño", ru: "Отчёт о долях продаж цветочных горшков по размерам",
  },
  "same-area-different-perimeters-lesson": {
    "zh-CN": "同面积不同周长数学课", "zh-TW": "同面積不同周長數學課", ja: "面積が同じで周りの長さが異なる長方形の授業", ko: "넓이가 같고 둘레가 다른 직사각형 수업",
    fr: "Leçon sur les périmètres de rectangles de même aire", es: "Clase sobre perímetros de rectángulos de igual área", ru: "Урок о разных периметрах фигур одинаковой площади",
  },
  "river-map-label-placement-thesis-defense": {
    "zh-CN": "河流地图地名标注位置论文答辩", "zh-TW": "河流地圖地名標註位置論文答辯", ja: "河川地図の地名配置に関する学位論文発表", ko: "하천 지도의 지명 배치에 관한 논문 심사",
    fr: "Soutenance sur le placement des noms de lieux sur une carte fluviale", es: "Defensa de tesis sobre la ubicación de topónimos en mapas fluviales", ru: "Защита диссертации о размещении названий на картах рек",
  },
  "adhesive-reaction-history-clinical-case": {
    "zh-CN": "疑似医用胶带反应问诊病例", "zh-TW": "疑似醫療膠帶反應問診病例", ja: "医療用テープによる反応が疑われる問診症例", ko: "의료용 테이프 반응이 의심되는 문진 사례",
    fr: "Cas clinique sur une réaction présumée au ruban adhésif médical", es: "Caso clínico de posible reacción a la cinta adhesiva médica", ru: "Клинический разбор возможной реакции на медицинский пластырь",
  },
  "robot-grasp-point-ai-evaluation": {
    "zh-CN": "机器人抓取点 AI 评估", "zh-TW": "機器人抓取點 AI 評估", ja: "AIによるロボットの把持点予測の評価", ko: "로봇 파지점 예측 AI 평가",
    fr: "Évaluation des points de préhension prédits par IA en robotique", es: "Evaluación de puntos de agarre robótico predichos por IA", ru: "Оценка прогнозирования точки захвата робота с помощью ИИ",
  },
  "cut-paper-pelican-collage-portfolio": {
    "zh-CN": "鹈鹕剪纸拼贴作品集", "zh-TW": "鵜鶘剪紙拼貼作品集", ja: "ペリカンの切り紙コラージュ作品集", ko: "펠리컨 종이 오리기 콜라주 포트폴리오",
    fr: "Portfolio de collages de pélicans en papier découpé", es: "Portafolio de collages de pelícanos en papel recortado", ru: "Портфолио бумажных коллажей с пеликанами",
  },
  "eyedropper-color-picker-product-roadmap": {
    "zh-CN": "吸管取色工具产品路线图", "zh-TW": "滴管取色工具產品藍圖", ja: "スポイト式カラーピッカーの製品ロードマップ", ko: "스포이트 색상 선택 도구 제품 로드맵",
    fr: "Feuille de route de la pipette de couleur", es: "Hoja de ruta del cuentagotas de color", ru: "Дорожная карта инструмента «Пипетка»",
  },
  "t-shirt-screen-printing-business-plan": {
    "zh-CN": "T 恤丝网印刷店商业计划书", "zh-TW": "T 恤網版印刷店商業計畫書", ja: "Tシャツのシルクスクリーン印刷店の事業計画", ko: "티셔츠 실크스크린 인쇄소 사업계획서",
    fr: "Plan d’affaires d’un atelier de sérigraphie sur t-shirts", es: "Plan de negocio de serigrafía de camisetas", ru: "Бизнес-план мастерской шелкографии на футболках",
  },
  "truck-loading-sequence-startup-pitch": {
    "zh-CN": "货车装载排序应用融资路演", "zh-TW": "貨車裝載順序規劃應用募資簡報", ja: "トラック積み込み順アプリの資金調達ピッチ", ko: "트럭 적재 순서 앱 투자 유치 자료",
    fr: "Pitch d’une application de chargement de camions", es: "Presentación para inversores de una app de carga de camiones", ru: "Презентация стартапа по планированию загрузки грузовиков",
  },
  "acoustic-guitar-maker-company-profile": {
    "zh-CN": "原声吉他工坊企业介绍", "zh-TW": "木吉他工坊企業介紹", ja: "アコースティックギター工房の会社紹介", ko: "어쿠스틱 기타 공방 소개서",
    fr: "Présentation d’un atelier de guitares acoustiques", es: "Perfil de un taller de guitarras acústicas", ru: "Презентация мастерской акустических гитар",
  },
  "pear-juice-sampling-marketing-plan": {
    "zh-CN": "梨汁试饮营销方案", "zh-TW": "梨汁試飲行銷企劃", ja: "洋梨ジュースの試飲販促計画", ko: "배 주스 시음 마케팅 계획",
    fr: "Plan marketing de dégustation de jus de poire", es: "Plan de marketing para degustar zumo de pera", ru: "Маркетинговый план дегустации грушевого сока",
  },
  "school-pollinator-watch-project-proposal": {
    "zh-CN": "校园花园传粉昆虫观察站项目提案", "zh-TW": "校園花園授粉昆蟲觀察站計畫提案", ja: "学校の花壇での訪花昆虫観察企画", ko: "학교 정원 꽃가루 매개 곤충 관찰소 제안서",
    fr: "Projet d’observation des pollinisateurs à l’école", es: "Proyecto de observación de polinizadores en la escuela", ru: "Проект наблюдения за опылителями в школьном саду",
  },
  "customer-concentration-sales-report": {
    "zh-CN": "客户销售额集中度分析报告", "zh-TW": "客戶銷售額集中度分析報告", ja: "主要顧客への売上集中度レポート", ko: "고객별 매출 집중도 보고서",
    fr: "Rapport sur la concentration des ventes par client", es: "Informe de concentración de ventas por cliente", ru: "Отчёт о концентрации продаж по клиентам",
  },
  "direct-speech-quotation-marks-lesson": {
    "zh-CN": "英语直接引语与引号教案", "zh-TW": "英語直接引語與引號教案", ja: "英語の直接話法と引用符の授業案", ko: "영어 직접 화법과 따옴표 수업안",
    fr: "Leçon sur le discours direct et les guillemets en anglais", es: "Lección de estilo directo y comillas en inglés", ru: "Урок о прямой речи и кавычках в английском языке",
  },
  "film-screen-direction-thesis-defense": {
    "zh-CN": "电影画面运动方向研究论文答辩", "zh-TW": "電影畫面運動方向研究論文口試", ja: "映画の画面内の移動方向に関する論文審査", ko: "영화 화면 속 이동 방향 연구 논문 심사",
    fr: "Soutenance sur le sens du mouvement à l’écran", es: "Defensa de tesis sobre la dirección del movimiento en pantalla", ru: "Защита работы о направлении движения в кадре",
  },
  "pain-rating-context-clinical-case": {
    "zh-CN": "疼痛评分问诊病例讨论", "zh-TW": "疼痛評分問診病例討論", ja: "痛みの評価時点を確認する症例検討", ko: "통증 점수 문진 증례 토의",
    fr: "Cas clinique sur le contexte d’évaluation de la douleur", es: "Caso clínico sobre el contexto de la puntuación del dolor", ru: "Клинический разбор оценки боли при опросе пациента",
  },
  "ai-background-removal-evaluation": {
    "zh-CN": "AI 抠图效果评估", "zh-TW": "AI 去背效果評估", ja: "AI背景除去の品質評価", ko: "AI 배경 제거 품질 평가",
    fr: "Évaluation du détourage par IA", es: "Evaluación de la eliminación de fondos con IA", ru: "Оценка качества удаления фона с помощью ИИ",
  },
  "hot-air-balloon-embroidery-portfolio": {
    "zh-CN": "热气球刺绣布章设计作品集", "zh-TW": "熱氣球刺繡布章設計作品集", ja: "熱気球の刺繍ワッペン作品集", ko: "열기구 자수 패치 디자인 포트폴리오",
    fr: "Portfolio d’écussons brodés à motif de montgolfière", es: "Portafolio de parches bordados de globos aerostáticos", ru: "Портфолио вышитых нашивок с воздушным шаром",
  },
  "whiteboard-voting-product-roadmap": {
    "zh-CN": "在线白板投票功能产品路线图", "zh-TW": "線上白板投票功能產品藍圖", ja: "オンラインホワイトボードの投票機能ロードマップ", ko: "온라인 화이트보드 투표 기능 로드맵",
    fr: "Feuille de route du vote sur tableau blanc en ligne", es: "Hoja de ruta de votación en pizarra digital", ru: "Дорожная карта голосования на онлайн-доске",
  },
  "film-lab-business-plan": {
    "zh-CN": "胶卷冲扫店商业计划", "zh-TW": "底片沖掃店商業計畫", ja: "フィルム現像店の事業計画", ko: "필름 현상소 사업 계획",
    fr: "Plan d’affaires d’un laboratoire photo argentique", es: "Plan de negocio de un laboratorio de revelado", ru: "Бизнес-план фотолаборатории",
  },
  "language-exchange-timer-pitch-deck": {
    "zh-CN": "语言交换计时应用融资路演", "zh-TW": "語言交換計時應用募資簡報", ja: "言語交換タイマーアプリの資金調達ピッチ", ko: "언어 교환 타이머 앱 투자 제안",
    fr: "Présentation d’une appli de tandem linguistique chronométré", es: "Presentación de una app de intercambio de idiomas por turnos", ru: "Питч приложения с таймером для языкового обмена",
  },
  "picture-framing-company-profile": {
    "zh-CN": "定制装裱工作室介绍", "zh-TW": "訂製裱框工作室介紹", ja: "オーダー額装工房の会社紹介", ko: "맞춤 액자 공방 소개",
    fr: "Présentation d’un atelier d’encadrement sur mesure", es: "Perfil de un taller de enmarcación a medida", ru: "Презентация багетной мастерской",
  },
  "twilight-gondola-marketing-plan": {
    "zh-CN": "黄昏观光缆车营销计划", "zh-TW": "黃昏觀光纜車行銷計畫", ja: "夕暮れのゴンドラ観光の販促計画", ko: "노을 관광 곤돌라 마케팅 계획",
    fr: "Plan marketing pour une télécabine au crépuscule", es: "Plan de marketing para paseos en teleférico al atardecer", ru: "План продвижения вечерних поездок по канатной дороге",
  },
  "skatepark-board-rack-project-proposal": {
    "zh-CN": "滑板公园存板架项目提案", "zh-TW": "滑板公園置板架專案提案", ja: "スケートパークのボードラック設置提案", ko: "스케이트파크 보드 거치대 설치 제안",
    fr: "Projet de rangement des planches au skatepark", es: "Propuesta de aparcamiento de tablas en un parque de patinaje", ru: "Проект стойки для досок в скейт-парке",
  },
  "average-order-value-sales-report": {
    "zh-CN": "平均订单金额销售报告", "zh-TW": "平均訂單金額銷售報告", ja: "平均注文単価の売上レポート", ko: "평균 주문 금액 매출 보고서",
    fr: "Rapport de ventes sur le panier moyen", es: "Informe de ventas sobre el valor medio del pedido", ru: "Отчёт о продажах и средней сумме заказа",
  },
  "gecko-camouflage-science-lesson": {
    "zh-CN": "壁虎与动物伪装科学课", "zh-TW": "壁虎與動物偽裝自然課", ja: "ヤモリと動物の擬態を学ぶ理科授業", ko: "도마뱀붙이와 동물의 위장 과학 수업",
    fr: "Leçon de sciences sur le camouflage du gecko", es: "Clase de ciencias sobre el camuflaje del geco", ru: "Урок естествознания о маскировке геккона",
  },
  "still-life-cropping-thesis-defense": {
    "zh-CN": "静物画构图裁切论文答辩", "zh-TW": "靜物畫構圖裁切論文口試", ja: "静物画のトリミングに関する論文審査", ko: "정물화의 화면 잘림에 관한 논문 심사",
    fr: "Soutenance sur le cadrage des natures mortes", es: "Defensa de tesis sobre el encuadre en bodegones", ru: "Защита диссертации о кадрировании натюрмортов",
  },
  "dry-mouth-interview-clinical-case": {
    "zh-CN": "口干病史采集病例讨论", "zh-TW": "口乾病史詢問病例討論", ja: "口の渇きに関する問診の症例検討", ko: "구강 건조 문진 증례 토의",
    fr: "Cas clinique sur l’entretien autour de la bouche sèche", es: "Caso clínico de entrevista sobre sequedad bucal", ru: "Клинический разбор опроса при жалобе на сухость во рту",
  },
  "word-sense-disambiguation-ai-evaluation": {
    "zh-CN": "AI 词义消歧评估", "zh-TW": "AI 詞義消歧評估", ja: "AIによる語義曖昧性解消の評価", ko: "AI 단어 의미 중의성 해소 평가",
    fr: "Évaluation de la désambiguïsation lexicale par IA", es: "Evaluación de la desambiguación léxica con IA", ru: "Оценка снятия лексической неоднозначности с помощью ИИ",
  },
  "space-postage-stamp-illustration-portfolio": {
    "zh-CN": "太空邮票插画作品集", "zh-TW": "太空郵票插畫作品集", ja: "宇宙切手のイラスト作品集", ko: "우주 우표 일러스트 포트폴리오",
    fr: "Portfolio de timbres illustrés sur l’espace", es: "Portafolio de ilustración de sellos espaciales", ru: "Портфолио иллюстраций для почтовых марок о космосе",
  },
  "play-next-queue-product-roadmap": {
    "zh-CN": "下一首播放功能产品路线图", "zh-TW": "下一首播放功能產品藍圖", ja: "「次に再生」機能の製品ロードマップ", ko: "다음 곡 재생 기능 제품 로드맵",
    fr: "Feuille de route de la fonction « Écouter ensuite »", es: "Hoja de ruta de la función «Reproducir a continuación»", ru: "Дорожная карта функции «Воспроизвести следующим»",
  },
};

const formatFreeTemplateTitle: Record<Exclude<Locale, "en">, (subject: string) => string> = {
  "zh-CN": subject => `免费${subject} PowerPoint 模板`,
  "zh-TW": subject => `免費${subject} PowerPoint 範本`,
  ja: subject => `${subject}用の無料 PowerPoint テンプレート`,
  ko: subject => `${subject} 무료 PowerPoint 템플릿`,
  fr: subject => `${subject} – Modèle PowerPoint gratuit`,
  es: subject => `${subject} – Plantilla de PowerPoint gratuita`,
  ru: subject => `${subject} — бесплатный шаблон PowerPoint`,
};

export function localizedTemplateName(template: PptTemplate, locale: Locale) {
  if (locale !== "en" && Object.hasOwn(templateSubjects, template.slug)) {
    const shortName = templateSubjects[template.slug][locale];
    return { name: formatFreeTemplateTitle[locale](shortName), shortName };
  }
  const names = localized20261216Names[locale]?.[template.slug] ?? localized20261215Names[locale]?.[template.slug] ?? localized20261213Names[locale]?.[template.slug] ?? localized20261212Names[locale]?.[template.slug] ?? localized20261211Names[locale]?.[template.slug] ?? localized20261210Names[locale]?.[template.slug] ?? localized20261209Names[locale]?.[template.slug] ?? localized20261208Names[locale]?.[template.slug] ?? localized20261207Names[locale]?.[template.slug] ?? localized20261206Names[locale]?.[template.slug] ?? localized20261205Names[locale]?.[template.slug] ?? localized20261203Names[locale]?.[template.slug] ?? localized20261202Names[locale]?.[template.slug] ?? localized20261201Names[locale]?.[template.slug] ?? localized20261130Names[locale]?.[template.slug] ?? localized20261129Names[locale]?.[template.slug] ?? localized20261128Names[locale]?.[template.slug] ?? localized20261127Names[locale]?.[template.slug] ?? localized20261113Names[locale]?.[template.slug] ?? localized20261112Names[locale]?.[template.slug] ?? localized20261110Names[locale]?.[template.slug] ?? localized20261021Names[locale]?.[template.slug] ?? localized20261020Names[locale]?.[template.slug] ?? localized20261019Round2Names[locale]?.[template.slug] ?? localized20260911Round2Names[locale]?.[template.slug] ?? localized20260911Names[locale]?.[template.slug] ?? localized20260910Round2Names[locale]?.[template.slug] ?? localized20260910Names[locale]?.[template.slug] ?? localizedDailyNames[locale]?.[template.slug] ?? localizedNames[locale]?.[template.slug];
  return { name: names?.[0] ?? template.name, shortName: names?.[1] ?? template.shortName };
}

export function localizedCategoryName(category: TemplateCategory, locale: Locale) {
  const templateSlug = `${category.slug}-presentation`;
  const exceptions: Record<string, string> = { "business-plan": "business-plan-presentation", "pitch-deck": "startup-pitch-deck", "company-profile": "company-profile-presentation", marketing: "marketing-plan-presentation", education: "lesson-plan-presentation", medical: "clinical-case-presentation", portfolio: "creative-portfolio-presentation" };
  return localizedNames[locale]?.[exceptions[category.slug] ?? templateSlug]?.[1] ?? category.name;
}
