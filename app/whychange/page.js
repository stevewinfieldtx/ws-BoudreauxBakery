'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const GOLD = '#C9A962'
const DARK = '#030303'
const LDARK = '#0E0E1A'
const CREAM = '#F5F5F3'
const GREEN = '#1a7a45'
const RED = '#8B1A1A'
const PURPLE = '#9966cc'

// ─────────────────────────────────────────────────────────────────────────────
// CONTENT — all 5 languages
// ─────────────────────────────────────────────────────────────────────────────
const CONTENT = {
  en: {
    flag: '🇬🇧', label: 'English',
    headline: 'Why Change Your Website?',
    sub: 'A business case for Le Bordeaux Bakery — prepared by NYN Impact',
    tagline: '"The only French wholesale bakery in Da Nang is invisible online. Let\'s fix that."',

    cvTitle: 'The Real Value of a New Customer',
    cvBody: 'A coffee and pastry at Le Bordeaux costs around ₫80,000. Small in isolation. But customers don\'t visit once — they become regulars. And regulars compound.',
    cvTable: [
      ['Month', 'New Customers', 'Total Regulars', 'Monthly Revenue', 'Running Annual'],
      ['Month 1', '+5', '5', '₫400,000', '₫400,000'],
      ['Month 2', '+5', '10', '₫800,000', '₫1,200,000'],
      ['Month 3', '+5', '15', '₫1,200,000', '₫2,400,000'],
      ['Month 6', '+5', '30', '₫2,400,000', '₫10,800,000'],
      ['Month 12', '+5', '60', '₫4,800,000', '₫37,200,000'],
    ],
    cvNote: 'Conservative model: 1 visit/month per customer at ₫80,000 avg. Excludes sandwiches, drinks, cakes, group orders, and friends brought along. Real per-visit spend is typically ₫120,000–₫200,000.',
    cvBonus: [
      '📱 Every new regular is a social media post waiting to happen — "destination bakery" status is earned through regulars, not tourists',
      '🤝 Expat and food blogger networks amplify organically once the bakery has a searchable online identity',
      '🏨 Each retail visitor is a potential wholesale lead — hotel breakfast buyers and café owners eat here too',
    ],

    probTitle: 'The Problem: You\'re Invisible',
    probItems: [
      ['Google can\'t find you', 'The current site is a JavaScript app that may index as a blank page. You are functionally absent from search results.'],
      ['AI search returns nothing', 'When tourists ask ChatGPT or Gemini "best bakery in Da Nang," Le Bordeaux doesn\'t appear. AI search is the fastest-growing channel in 2025.'],
      ['Zero "near me" signals', 'No geo tags, no structured data, no local schema. Every "bakery near me" search near Mỹ Đa Đông skips you entirely.'],
      ['Wholesale advantage is buried', 'Da Nang\'s only French wholesale bread supplier — hidden in paragraph 3. Hotels and restaurants can\'t find you when they\'re looking to order.'],
      ['The category is unclaimed', 'Paris Levain (#3 TripAdvisor) has no website. Pâtisserie de Lux has no website. The first business to rank owns this permanently.'],
    ],

    solTitle: 'What NYN Impact Delivers',
    oneTimeLabel: 'ONE-TIME — Analysis, Research & Build',
    solItems: [
      ['Initial Analysis', 'Full audit of your current digital footprint — what\'s indexed, what\'s broken, where the gaps are.'],
      ['Market Research', 'Search volume analysis, tourist and expat search behavior in Da Nang, keyword opportunity mapping.'],
      ['Competitive Analysis', 'Every French bakery in Da Nang examined: web presence, reviews, SEO gaps, your durable advantages.'],
      ['Website Design & Build', 'Premium Next.js site — cinematic animations, multilingual (EN/FR/VN/KR/RU), Schema.org, Grab integration, AI search ready.'],
    ],
    ongoingLabel: 'ONGOING MONTHLY — Included in Core Retainer',
    ongoingItems: [
      ['Secure Web Hosting', 'Enterprise-grade Vercel hosting — 99.99% uptime, global CDN, zero maintenance required from you.'],
      ['Search Engine Optimization', 'Continuous keyword targeting, content signals, and technical health to grow your Google rankings month over month.'],
      ['"Near Me" Optimization', 'Google Business Profile management, local citations, Maps ranking signals — so tourists find you the moment they land.'],
      ['AI Search Optimization', 'FAQ schemas and structured data that put Le Bordeaux into ChatGPT, Perplexity, and Google AI Overview answers.'],
      ['Competitive Monitoring', 'Monthly watch on competitor moves. If Paris Levain launches a site, you\'ll know immediately and we\'ll respond.'],
    ],
    optLabel: 'OPTIONAL ADD-ONS — Each Priced Independently',
    optItems: [
      ['Review Management & Growth', 'Systematic campaigns to grow your Google review count and rating. QR checkout cards, follow-up sequences, response management. More reviews = higher Maps rank = more walk-ins.', '₫1,500,000/mo', '₫3,000,000–₫8,000,000/mo'],
      ['Social Media Content — 30 posts/month', 'Professional French bakery content calendar. Photo concepts, captions, scheduling, and execution — 30 posts per month delivered to your accounts.', '₫3,000,000/mo', '₫8,000,000–₫15,000,000/mo'],
      ['Influencer & Expat Strategy', 'Targeted outreach to Da Nang food bloggers, expat community pages, and travel micro-influencers. Strategy, coordination, and monthly reporting included.', '₫2,000,000/mo', '₫5,000,000–₫20,000,000/mo'],
    ],

    contractTitle: 'The Agreement',
    contractItems: [
      {
        icon: '📅',
        label: 'Annual Commitment',
        body: 'We work on a 12-month agreement. This gives you the compounding SEO and AI search results that short engagements can\'t deliver — rankings build over months, not weeks. It also allows us to invest fully in your account from day one.'
      },
      {
        icon: '🛡️',
        label: '90-Day Satisfaction Guarantee',
        body: 'We\'re confident enough in our results to back them with a guarantee. If you don\'t see measurable improvement in Google visibility, Maps presence, or website traffic in the first 90 days, you may exit the agreement with 30 days written notice. No penalties.'
      },
      {
        icon: '🔒',
        label: 'Setup Fee is Non-Refundable',
        body: 'The one-time analysis and build fee (₫5,000,000) covers real work completed before the monthly relationship begins. This fee is non-refundable regardless of exit timing — which is fair to both parties.'
      },
      {
        icon: '📊',
        label: 'What "Measurable Improvement" Means',
        body: 'We define this clearly upfront: Google Search Console impressions growth, Google Maps profile views and actions, and at least one traceable customer enquiry or walk-in attributable to organic search. We set the baseline at kickoff so there\'s no ambiguity.'
      },
    ],

    priceTitle: 'Investment Summary',
    priceNote: 'All prices in Vietnamese Dong (VND). Market rates based on Da Nang and Ho Chi Minh City agency pricing, 2025. NYN Impact pricing reflects AI-assisted delivery with no agency overhead.',
    annualSaving: '12-month agreement includes 1 month free — equivalent to ₫5,000,000 in savings vs. month-to-month.',

    priceRows: [
      { section: 'ONE-TIME', label: 'Full analysis, research, competitive audit + website design & build', market: '₫28,000,000–₫75,000,000', nyn: '₫5,000,000', note: 'Non-refundable. Work begins immediately.' },
      { section: 'MONTHLY CORE', label: 'Hosting + SEO + Near Me + AI Search + Competitive monitoring', market: '₫10,000,000–₫25,000,000/mo', nyn: '₫5,000,000/mo', note: '12-month agreement. 90-day satisfaction exit clause.' },
      { section: 'ADD-ON', label: 'Review management & growth', market: '₫3,000,000–₫8,000,000/mo', nyn: '₫1,500,000/mo', note: 'Cancel anytime with 30 days notice.' },
      { section: 'ADD-ON', label: 'Social media content — 30 posts/month', market: '₫8,000,000–₫15,000,000/mo', nyn: '₫3,000,000/mo', note: 'Cancel anytime with 30 days notice.' },
      { section: 'ADD-ON', label: 'Influencer & expat strategy', market: '₫5,000,000–₫20,000,000/mo', nyn: '₫2,000,000/mo', note: 'Cancel anytime with 30 days notice.' },
      { section: 'FULL BUNDLE', label: 'Everything — Core + all 3 add-ons', market: '₫26,000,000–₫68,000,000/mo', nyn: '₫11,500,000/mo', note: 'Best value. One-time fee still applies.' },
    ],

    roiTitle: 'Return on Investment',
    roiItems: [
      { label: 'Break-Even Point', value: '< 1 Month', note: 'One new wholesale hotel account at ₫25M/month covers the entire annual investment' },
      { label: 'Year 1 — Retail Only', value: '₫37M+', note: 'Just 5 new regulars/month compounding at ₫80K/visit, conservative model' },
      { label: 'Year 1 — With Wholesale', value: '₫300M–₫600M+', note: '2–3 hotel or restaurant wholesale accounts added through improved visibility' },
    ],

    cta: 'Ready to own the French bakery category in Da Nang?',
    ctaContact: 'Contact NYN Impact',
  },

  // ── FRENCH ────────────────────────────────────────────────────────────────
  fr: {
    flag: '🇫🇷', label: 'Français',
    headline: 'Pourquoi Changer Votre Site Web ?',
    sub: 'Dossier commercial pour Le Bordeaux Bakery — préparé par NYN Impact',
    tagline: '"La seule boulangerie française grossiste à Da Nang est invisible en ligne. Corrigeons ça."',

    cvTitle: 'La Vraie Valeur d\'un Nouveau Client',
    cvBody: 'Un café et une pâtisserie chez Le Bordeaux coûte environ ₫80 000. Peu en apparence. Mais les clients ne viennent pas une seule fois — ils deviennent des habitués. Et les habitués se cumulent.',
    cvTable: [
      ['Mois', 'Nouveaux clients', 'Total habitués', 'Revenus mensuels', 'Cumul annuel'],
      ['Mois 1', '+5', '5', '₫400 000', '₫400 000'],
      ['Mois 2', '+5', '10', '₫800 000', '₫1 200 000'],
      ['Mois 3', '+5', '15', '₫1 200 000', '₫2 400 000'],
      ['Mois 6', '+5', '30', '₫2 400 000', '₫10 800 000'],
      ['Mois 12', '+5', '60', '₫4 800 000', '₫37 200 000'],
    ],
    cvNote: 'Modèle conservateur : 1 visite/mois par client à ₫80 000 en moyenne. Hors sandwichs, boissons, gâteaux, commandes de groupe et amis amenés. La dépense réelle par visite est généralement de ₫120 000–₫200 000.',
    cvBonus: [
      '📱 Chaque nouveau régulier est une future publication sur les réseaux sociaux — le statut de "boulangerie de destination" se construit avec les habitués',
      '🤝 Les réseaux expatriés et blogueurs culinaires amplifient organiquement une fois que la boulangerie a une identité en ligne trouvable',
      '🏨 Chaque visiteur particulier est un lead grossiste potentiel — les acheteurs pour les petits déjeuners d\'hôtel mangent ici aussi',
    ],

    probTitle: 'Le Problème : Vous Êtes Invisible',
    probItems: [
      ['Google ne vous trouve pas', 'Le site actuel est une application JavaScript qui peut être indexée comme page vide. Vous êtes fonctionnellement absent des résultats de recherche.'],
      ['La recherche IA ne retourne rien', 'Quand les touristes demandent à ChatGPT "meilleure boulangerie à Da Nang", Le Bordeaux n\'apparaît pas.'],
      ['Zéro signal "près de moi"', 'Pas de balises géo, pas de données structurées. Chaque recherche "boulangerie près de moi" vous ignore.'],
      ['L\'avantage grossiste est enfoui', 'Le seul fournisseur grossiste français à Da Nang — caché au paragraphe 3. Les hôtels et restaurants ne vous trouvent pas.'],
      ['La catégorie est inoccupée', 'Paris Levain (#3 TripAdvisor) n\'a pas de site web. Pâtisserie de Lux non plus. Le premier à se positionner possède la catégorie définitivement.'],
    ],

    solTitle: 'Ce que Délivre NYN Impact',
    oneTimeLabel: 'UNIQUE — Analyse, Recherche & Développement',
    solItems: [
      ['Analyse initiale', 'Audit complet de votre empreinte numérique — ce qui est indexé, ce qui est cassé, où sont les lacunes.'],
      ['Étude de marché', 'Analyse du volume de recherche, comportement des touristes et expatriés à Da Nang, cartographie des opportunités de mots-clés.'],
      ['Analyse concurrentielle', 'Chaque boulangerie française à Da Nang examinée : présence web, avis, lacunes SEO, vos avantages durables.'],
      ['Design & Développement', 'Site Next.js premium — animations cinématographiques, multilingue (EN/FR/VN/KR/RU), Schema.org, intégration Grab, optimisé IA.'],
    ],
    ongoingLabel: 'MENSUEL — Inclus dans l\'Abonnement Principal',
    ongoingItems: [
      ['Hébergement Sécurisé', 'Hébergement Vercel — 99,99% de disponibilité, CDN mondial, zéro maintenance pour vous.'],
      ['Optimisation SEO', 'Ciblage continu de mots-clés et surveillance technique pour améliorer vos classements Google mois après mois.'],
      ['Optimisation "Près de Moi"', 'Gestion du Profil Google Business, citations locales, signaux Maps — pour que les touristes vous trouvent à leur arrivée.'],
      ['Optimisation Recherche IA', 'Schémas FAQ et données structurées qui placent Le Bordeaux dans les réponses de ChatGPT, Perplexity et Google AI.'],
      ['Veille Concurrentielle', 'Surveillance mensuelle des mouvements des concurrents. Si Paris Levain lance un site, vous le saurez immédiatement.'],
    ],
    optLabel: 'OPTIONS COMPLÉMENTAIRES — Chacune Tarifée Indépendamment',
    optItems: [
      ['Gestion & Croissance des Avis', 'Campagnes systématiques pour développer votre nombre d\'avis Google et votre note. QR codes en caisse, séquences de suivi, gestion des réponses.', '₫1 500 000/mois', '₫3 000 000–₫8 000 000/mois'],
      ['Contenu Réseaux Sociaux — 30 posts/mois', 'Calendrier de contenu professionnel de boulangerie française. Concepts photos, légendes, planification et exécution — 30 posts par mois livrés sur vos comptes.', '₫3 000 000/mois', '₫8 000 000–₫15 000 000/mois'],
      ['Stratégie Influenceurs & Expatriés', 'Ciblage des blogueurs food de Da Nang, pages de communautés expatriées et micro-influenceurs voyage. Stratégie, coordination et rapport mensuel inclus.', '₫2 000 000/mois', '₫5 000 000–₫20 000 000/mois'],
    ],

    contractTitle: 'L\'Accord',
    contractItems: [
      { icon: '📅', label: 'Engagement Annuel', body: 'Nous travaillons sur un accord de 12 mois. Cela vous donne les résultats SEO et de recherche IA cumulatifs qu\'un engagement court ne peut pas offrir — les classements se construisent sur des mois, pas des semaines. Cela nous permet aussi d\'investir pleinement dans votre compte dès le premier jour.' },
      { icon: '🛡️', label: 'Garantie Satisfaction 90 Jours', body: 'Nous sommes suffisamment confiants dans nos résultats pour les garantir. Si vous ne constatez pas d\'amélioration mesurable de votre visibilité Google, présence Maps ou trafic web dans les 90 premiers jours, vous pouvez sortir de l\'accord avec un préavis écrit de 30 jours. Sans pénalités.' },
      { icon: '🔒', label: 'Les Frais d\'Installation sont Non Remboursables', body: 'Les frais uniques d\'analyse et de développement (₫5 000 000) couvrent un travail réel effectué avant le début de la relation mensuelle. Ces frais sont non remboursables quelle que soit la date de sortie — ce qui est équitable pour les deux parties.' },
      { icon: '📊', label: 'Ce que "Amélioration Mesurable" Signifie', body: 'Nous le définissons clairement dès le début : croissance des impressions Google Search Console, vues et actions du profil Google Maps, et au moins une demande ou visite traçable attribuable à la recherche organique. Nous établissons la référence au lancement pour qu\'il n\'y ait aucune ambiguïté.' },
    ],

    priceTitle: 'Résumé de l\'Investissement',
    priceNote: 'Tous les prix en Dong Vietnamien (VND). Tarifs du marché basés sur les agences de Da Nang et Ho Chi Minh-Ville, 2025. NYN Impact reflète une livraison assistée par IA sans frais généraux d\'agence.',
    annualSaving: 'L\'accord de 12 mois inclut 1 mois offert — soit ₫5 000 000 d\'économies par rapport au tarif mensuel.',

    priceRows: [
      { section: 'UNIQUE', label: 'Analyse complète, recherche, audit concurrentiel + design & développement du site', market: '₫28 000 000–₫75 000 000', nyn: '₫5 000 000', note: 'Non remboursable. Le travail commence immédiatement.' },
      { section: 'MENSUEL', label: 'Hébergement + SEO + Près de Moi + IA + Veille concurrentielle', market: '₫10 000 000–₫25 000 000/mois', nyn: '₫5 000 000/mois', note: 'Accord 12 mois. Clause de sortie satisfaction 90 jours.' },
      { section: 'OPTION', label: 'Gestion & croissance des avis', market: '₫3 000 000–₫8 000 000/mois', nyn: '₫1 500 000/mois', note: 'Résiliable à tout moment avec 30 jours de préavis.' },
      { section: 'OPTION', label: 'Contenu réseaux sociaux — 30 posts/mois', market: '₫8 000 000–₫15 000 000/mois', nyn: '₫3 000 000/mois', note: 'Résiliable à tout moment avec 30 jours de préavis.' },
      { section: 'OPTION', label: 'Stratégie influenceurs & expatriés', market: '₫5 000 000–₫20 000 000/mois', nyn: '₫2 000 000/mois', note: 'Résiliable à tout moment avec 30 jours de préavis.' },
      { section: 'BUNDLE COMPLET', label: 'Tout inclus — Abonnement principal + 3 options', market: '₫26 000 000–₫68 000 000/mois', nyn: '₫11 500 000/mois', note: 'Meilleur rapport qualité-prix. Frais uniques toujours applicables.' },
    ],

    roiTitle: 'Retour sur Investissement',
    roiItems: [
      { label: 'Seuil de Rentabilité', value: '< 1 Mois', note: 'Un seul compte grossiste hôtel à ₫25M/mois couvre l\'intégralité de l\'investissement annuel' },
      { label: 'An 1 — Détail Uniquement', value: '₫37M+', note: 'Seulement 5 nouveaux habitués/mois se cumulant à ₫80K/visite, modèle conservateur' },
      { label: 'An 1 — Avec Grossiste', value: '₫300M–₫600M+', note: '2–3 comptes grossistes hôtels ou restaurants ajoutés grâce à une visibilité améliorée' },
    ],

    cta: 'Prêt à posséder la catégorie boulangerie française à Da Nang ?',
    ctaContact: 'Contacter NYN Impact',
  },

  // ── VIETNAMESE ────────────────────────────────────────────────────────────
  vn: {
    flag: '🇻🇳', label: 'Tiếng Việt',
    headline: 'Tại Sao Cần Thay Đổi Website?',
    sub: 'Hồ sơ kinh doanh cho Le Bordeaux Bakery — chuẩn bị bởi NYN Impact',
    tagline: '"Nhà cung cấp bánh mì Pháp bán sỉ duy nhất tại Đà Nẵng đang vô hình trực tuyến. Hãy thay đổi điều đó."',

    cvTitle: 'Giá Trị Thực Sự Của Một Khách Hàng Mới',
    cvBody: 'Một cà phê và bánh ngọt tại Le Bordeaux có giá khoảng ₫80.000. Nhỏ khi nhìn đơn lẻ. Nhưng khách hàng không chỉ đến một lần — họ trở thành khách quen. Và khách quen tích lũy theo thời gian.',
    cvTable: [
      ['Tháng', 'Khách hàng mới', 'Tổng khách quen', 'Doanh thu tháng', 'Lũy kế năm'],
      ['Tháng 1', '+5', '5', '₫400.000', '₫400.000'],
      ['Tháng 2', '+5', '10', '₫800.000', '₫1.200.000'],
      ['Tháng 3', '+5', '15', '₫1.200.000', '₫2.400.000'],
      ['Tháng 6', '+5', '30', '₫2.400.000', '₫10.800.000'],
      ['Tháng 12', '+5', '60', '₫4.800.000', '₫37.200.000'],
    ],
    cvNote: 'Mô hình bảo thủ: 1 lần/tháng/khách hàng ở mức ₫80.000 trung bình. Không bao gồm bánh mì kẹp, đồ uống, bánh kem, đơn nhóm và bạn bè đi cùng. Chi tiêu thực tế mỗi lần thường là ₫120.000–₫200.000.',
    cvBonus: [
      '📱 Mỗi khách quen mới là một bài đăng mạng xã hội tiềm năng — vị thế "tiệm bánh đáng đến" được xây dựng từ khách quen, không phải khách du lịch',
      '🤝 Mạng lưới người nước ngoài và food blogger khuếch đại tự nhiên khi tiệm bánh có danh tính trực tuyến có thể tìm kiếm được',
      '🏨 Mỗi khách lẻ là khách hàng bán sỉ tiềm năng — người mua bữa sáng khách sạn và chủ quán cà phê cũng ăn ở đây',
    ],

    probTitle: 'Vấn Đề: Bạn Đang Vô Hình',
    probItems: [
      ['Google không tìm thấy bạn', 'Website hiện tại là ứng dụng JavaScript có thể được lập chỉ mục như trang trắng. Bạn thực sự vắng mặt trong kết quả tìm kiếm.'],
      ['Tìm kiếm AI không trả về kết quả', 'Khi du khách hỏi ChatGPT "tiệm bánh ngon nhất Đà Nẵng", Le Bordeaux không xuất hiện. Tìm kiếm AI là kênh phát triển nhanh nhất năm 2025.'],
      ['Không có tín hiệu "gần tôi"', 'Không có thẻ địa lý, không có dữ liệu có cấu trúc. Mọi tìm kiếm "tiệm bánh gần tôi" gần Mỹ Đa Đông đều bỏ qua bạn.'],
      ['Lợi thế bán sỉ bị chôn vùi', 'Nhà cung cấp bánh Pháp bán sỉ duy nhất tại Đà Nẵng — ẩn trong đoạn văn thứ 3. Khách sạn và nhà hàng không tìm thấy bạn khi cần đặt hàng.'],
      ['Danh mục chưa được chiếm lĩnh', 'Paris Levain (#3 TripAdvisor) không có website. Pâtisserie de Lux cũng không. Ai xếp hạng đầu tiên sẽ sở hữu danh mục này vĩnh viễn.'],
    ],

    solTitle: 'NYN Impact Mang Lại Gì',
    oneTimeLabel: 'MỘT LẦN — Phân Tích, Nghiên Cứu & Xây Dựng',
    solItems: [
      ['Phân tích ban đầu', 'Kiểm tra toàn diện dấu ấn kỹ thuật số hiện tại — những gì được lập chỉ mục, những gì bị hỏng, những khoảng trống ở đâu.'],
      ['Nghiên cứu thị trường', 'Phân tích lượng tìm kiếm, hành vi tìm kiếm của du khách và người nước ngoài tại Đà Nẵng, bản đồ cơ hội từ khóa.'],
      ['Phân tích cạnh tranh', 'Mỗi tiệm bánh Pháp tại Đà Nẵng được kiểm tra: hiện diện web, đánh giá, khoảng trống SEO, lợi thế bền vững của bạn.'],
      ['Thiết kế & Xây dựng Website', 'Website Next.js cao cấp — hoạt ảnh điện ảnh, đa ngôn ngữ (EN/FR/VN/KR/RU), Schema.org, tích hợp Grab, sẵn sàng cho tìm kiếm AI.'],
    ],
    ongoingLabel: 'HÀNG THÁNG — Bao Gồm Trong Gói Dịch Vụ Cơ Bản',
    ongoingItems: [
      ['Hosting An Toàn', 'Hosting Vercel cấp doanh nghiệp — uptime 99,99%, CDN toàn cầu, không cần bảo trì từ phía bạn.'],
      ['Tối Ưu Hóa Công Cụ Tìm Kiếm', 'Nhắm mục tiêu từ khóa liên tục và theo dõi sức khỏe kỹ thuật để cải thiện thứ hạng Google tháng này qua tháng khác.'],
      ['Tối Ưu Hóa "Gần Tôi"', 'Quản lý Hồ Sơ Google Business, trích dẫn địa phương, tín hiệu xếp hạng Maps — để du khách tìm thấy bạn ngay khi đến nơi.'],
      ['Tối Ưu Hóa Tìm Kiếm AI', 'Sơ đồ FAQ và dữ liệu có cấu trúc đưa Le Bordeaux vào câu trả lời của ChatGPT, Perplexity và Google AI.'],
      ['Theo Dõi Cạnh Tranh', 'Theo dõi hàng tháng các động thái của đối thủ. Nếu Paris Levain ra mắt website, bạn sẽ biết ngay và chúng tôi sẽ phản ứng.'],
    ],
    optLabel: 'DỊCH VỤ TÙY CHỌN — Mỗi Loại Định Giá Độc Lập',
    optItems: [
      ['Quản Lý & Phát Triển Đánh Giá', 'Chiến dịch có hệ thống để tăng số lượng đánh giá Google và xếp hạng sao. Mã QR tại quầy thanh toán, chuỗi theo dõi, quản lý phản hồi.', '₫1.500.000/tháng', '₫3.000.000–₫8.000.000/tháng'],
      ['Nội Dung Mạng Xã Hội — 30 bài/tháng', 'Lịch nội dung tiệm bánh Pháp chuyên nghiệp. Concept ảnh, caption, lên lịch và thực thi — 30 bài/tháng được đăng trên tài khoản của bạn.', '₫3.000.000/tháng', '₫8.000.000–₫15.000.000/tháng'],
      ['Chiến Lược Influencer & Người Nước Ngoài', 'Tiếp cận có mục tiêu đến food blogger Đà Nẵng, trang cộng đồng người nước ngoài và micro-influencer du lịch. Chiến lược, phối hợp và báo cáo hàng tháng.', '₫2.000.000/tháng', '₫5.000.000–₫20.000.000/tháng'],
    ],

    contractTitle: 'Điều Khoản Hợp Đồng',
    contractItems: [
      { icon: '📅', label: 'Cam Kết Hàng Năm', body: 'Chúng tôi làm việc theo hợp đồng 12 tháng. Điều này mang lại cho bạn kết quả SEO và tìm kiếm AI tích lũy mà cam kết ngắn hạn không thể cung cấp — thứ hạng được xây dựng trong nhiều tháng, không phải nhiều tuần. Nó cũng cho phép chúng tôi đầu tư toàn diện vào tài khoản của bạn từ ngày đầu tiên.' },
      { icon: '🛡️', label: 'Bảo Đảm Hài Lòng 90 Ngày', body: 'Chúng tôi đủ tự tin vào kết quả của mình để bảo đảm chúng. Nếu bạn không thấy cải thiện đáng kể về khả năng hiển thị Google, sự hiện diện trên Maps hoặc lưu lượng website trong 90 ngày đầu tiên, bạn có thể thoát khỏi hợp đồng với thông báo bằng văn bản 30 ngày. Không có hình phạt.' },
      { icon: '🔒', label: 'Phí Cài Đặt Không Hoàn Lại', body: 'Phí một lần cho phân tích và xây dựng (₫5.000.000) bao gồm công việc thực sự được hoàn thành trước khi bắt đầu mối quan hệ hàng tháng. Khoản phí này không hoàn lại bất kể thời điểm thoát — điều này công bằng cho cả hai bên.' },
      { icon: '📊', label: '"Cải Thiện Đáng Kể" Có Nghĩa Là Gì', body: 'Chúng tôi xác định rõ ràng điều này ngay từ đầu: tăng trưởng lượt hiển thị Google Search Console, lượt xem và hành động trên hồ sơ Google Maps, và ít nhất một yêu cầu hoặc lượt ghé thăm có thể theo dõi được từ tìm kiếm tự nhiên. Chúng tôi thiết lập đường cơ sở khi khởi động để không có sự mơ hồ.' },
    ],

    priceTitle: 'Tóm Tắt Đầu Tư',
    priceNote: 'Tất cả giá tính bằng Đồng Việt Nam (VND). Giá thị trường dựa trên agency tại Đà Nẵng và TP.HCM, 2025. Giá NYN Impact phản ánh dịch vụ hỗ trợ AI không có chi phí overhead agency.',
    annualSaving: 'Hợp đồng 12 tháng bao gồm 1 tháng miễn phí — tương đương ₫5.000.000 tiết kiệm so với thanh toán hàng tháng.',

    priceRows: [
      { section: 'MỘT LẦN', label: 'Phân tích đầy đủ, nghiên cứu, kiểm tra cạnh tranh + thiết kế & xây dựng website', market: '₫28.000.000–₫75.000.000', nyn: '₫5.000.000', note: 'Không hoàn lại. Công việc bắt đầu ngay lập tức.' },
      { section: 'HÀNG THÁNG', label: 'Hosting + SEO + Gần Tôi + AI + Theo dõi cạnh tranh', market: '₫10.000.000–₫25.000.000/tháng', nyn: '₫5.000.000/tháng', note: 'Hợp đồng 12 tháng. Điều khoản thoát hài lòng 90 ngày.' },
      { section: 'TÙY CHỌN', label: 'Quản lý & phát triển đánh giá', market: '₫3.000.000–₫8.000.000/tháng', nyn: '₫1.500.000/tháng', note: 'Hủy bất cứ lúc nào với thông báo 30 ngày.' },
      { section: 'TÙY CHỌN', label: 'Nội dung mạng xã hội — 30 bài/tháng', market: '₫8.000.000–₫15.000.000/tháng', nyn: '₫3.000.000/tháng', note: 'Hủy bất cứ lúc nào với thông báo 30 ngày.' },
      { section: 'TÙY CHỌN', label: 'Chiến lược influencer & người nước ngoài', market: '₫5.000.000–₫20.000.000/tháng', nyn: '₫2.000.000/tháng', note: 'Hủy bất cứ lúc nào với thông báo 30 ngày.' },
      { section: 'GÓI ĐẦY ĐỦ', label: 'Tất cả — Gói cơ bản + 3 dịch vụ tùy chọn', market: '₫26.000.000–₫68.000.000/tháng', nyn: '₫11.500.000/tháng', note: 'Giá trị tốt nhất. Phí một lần vẫn áp dụng.' },
    ],

    roiTitle: 'Lợi Nhuận Đầu Tư',
    roiItems: [
      { label: 'Điểm Hòa Vốn', value: '< 1 Tháng', note: 'Một tài khoản khách sạn bán sỉ ở ₫25M/tháng chi trả toàn bộ đầu tư hàng năm' },
      { label: 'Năm 1 — Chỉ Lẻ', value: '₫37M+', note: 'Chỉ 5 khách quen mới/tháng tích lũy ở ₫80K/lần, mô hình bảo thủ' },
      { label: 'Năm 1 — Kèm Bán Sỉ', value: '₫300M–₫600M+', note: '2–3 tài khoản bán sỉ khách sạn hoặc nhà hàng được thêm vào nhờ khả năng hiển thị được cải thiện' },
    ],

    cta: 'Sẵn sàng chiếm lĩnh danh mục tiệm bánh Pháp tại Đà Nẵng?',
    ctaContact: 'Liên hệ NYN Impact',
  },

  // ── KOREAN ────────────────────────────────────────────────────────────────
  kr: {
    flag: '🇰🇷', label: '한국어',
    headline: '웹사이트를 왜 바꿔야 할까요?',
    sub: 'Le Bordeaux Bakery 사업 제안서 — NYN Impact 준비',
    tagline: '"다낭 유일의 프랑스 도매 베이커리가 온라인에서 보이지 않습니다. 지금 바꿉시다."',

    cvTitle: '신규 고객의 진짜 가치',
    cvBody: 'Le Bordeaux에서 커피와 페이스트리 한 번 방문 비용은 약 ₫80,000입니다. 단독으로는 작은 금액입니다. 하지만 고객은 한 번만 오지 않습니다 — 단골이 됩니다. 그리고 단골은 복리로 불어납니다.',
    cvTable: [
      ['월', '신규 고객', '총 단골', '월 매출', '누적 연간'],
      ['1월', '+5명', '5명', '₫400,000', '₫400,000'],
      ['2월', '+5명', '10명', '₫800,000', '₫1,200,000'],
      ['3월', '+5명', '15명', '₫1,200,000', '₫2,400,000'],
      ['6월', '+5명', '30명', '₫2,400,000', '₫10,800,000'],
      ['12월', '+5명', '60명', '₫4,800,000', '₫37,200,000'],
    ],
    cvNote: '보수적 모델: 고객당 월 1회 방문, 평균 ₫80,000. 샌드위치, 음료, 케이크, 그룹 주문, 동행인 미포함. 실제 방문당 지출은 보통 ₫120,000–₫200,000.',
    cvBonus: [
      '📱 새 단골은 소셜 미디어 게시물이 될 가능성이 높습니다 — "명소 베이커리" 지위는 단골로 만들어집니다',
      '🤝 온라인 검색 가능한 정체성이 생기면 외국인과 푸드 블로거 네트워크가 자연스럽게 확산됩니다',
      '🏨 소매 방문객은 잠재적 도매 리드입니다 — 호텔 조식 구매자와 카페 사장님도 여기서 식사합니다',
    ],

    probTitle: '문제: 당신은 보이지 않습니다',
    probItems: [
      ['Google이 찾지 못합니다', '현재 사이트는 Google이 빈 페이지로 인덱싱할 수 있는 JavaScript 앱입니다. 검색 결과에서 사실상 부재합니다.'],
      ['AI 검색 결과 없음', '관광객이 ChatGPT에 "다낭 최고 베이커리"를 물어볼 때 Le Bordeaux가 나타나지 않습니다. AI 검색은 2025년 가장 빠르게 성장하는 채널입니다.'],
      ['"근처" 신호 없음', '지오 태그, 구조화된 데이터 없음. Mỹ Đa Đông 근처의 "근처 베이커리" 검색마다 건너뜁니다.'],
      ['도매 이점이 숨겨져 있음', '다낭 유일의 프랑스 도매 빵 공급업체 — 세 번째 단락에 묻혀 있습니다. 호텔과 레스토랑이 주문하고 싶어도 찾지 못합니다.'],
      ['카테고리가 미점령 상태', 'Paris Levain (TripAdvisor #3)에게는 웹사이트가 없습니다. Pâtisserie de Lux도 없습니다. 먼저 순위를 차지한 곳이 영구적으로 소유합니다.'],
    ],

    solTitle: 'NYN Impact가 제공하는 것',
    oneTimeLabel: '일회성 — 분석, 연구 & 구축',
    solItems: [
      ['초기 분석', '현재 디지털 발자국 전체 감사 — 무엇이 인덱싱되고, 무엇이 깨졌으며, 격차가 어디에 있는지.'],
      ['시장 조사', '검색 볼륨 분석, 다낭 관광객과 외국인 검색 행동, 키워드 기회 매핑.'],
      ['경쟁 분석', '다낭의 모든 프랑스 베이커리 검토: 웹 존재, 리뷰, SEO 격차, 지속 가능한 이점.'],
      ['웹사이트 디자인 & 개발', '프리미엄 Next.js 사이트 — 시네마틱 애니메이션, 다국어(EN/FR/VN/KR/RU), Schema.org, Grab 연동, AI 검색 준비.'],
    ],
    ongoingLabel: '월간 — 코어 리테이너에 포함',
    ongoingItems: [
      ['안전한 웹 호스팅', 'Vercel 엔터프라이즈급 호스팅 — 99.99% 가동률, 글로벌 CDN, 귀하의 유지 관리 불필요.'],
      ['검색 엔진 최적화', '지속적인 키워드 타겟팅과 기술적 건강 모니터링으로 매월 Google 순위 향상.'],
      ['"근처" 최적화', 'Google 비즈니스 프로필 관리, 로컬 인용, Maps 순위 신호 — 관광객이 도착하는 순간 찾을 수 있도록.'],
      ['AI 검색 최적화', 'ChatGPT, Perplexity, Google AI 답변에 Le Bordeaux가 등장하도록 FAQ 스키마와 구조화된 데이터.'],
      ['경쟁 모니터링', '경쟁사 동향 월간 모니터링. Paris Levain이 사이트를 출시하면 즉시 알고 대응합니다.'],
    ],
    optLabel: '선택 추가 서비스 — 각각 독립적으로 가격 책정',
    optItems: [
      ['리뷰 관리 & 성장', '구글 리뷰 수와 평점을 늘리기 위한 체계적인 캠페인. 계산대 QR 코드, 후속 시퀀스, 응답 관리.', '₫1,500,000/월', '₫3,000,000–₫8,000,000/월'],
      ['소셜 미디어 콘텐츠 — 30개 게시물/월', '전문 프랑스 베이커리 콘텐츠 캘린더. 사진 컨셉, 캡션, 스케줄링 및 실행 — 월 30개 게시물이 귀하의 계정에 전달됩니다.', '₫3,000,000/월', '₫8,000,000–₫15,000,000/월'],
      ['인플루언서 & 외국인 전략', '다낭 푸드 블로거, 외국인 커뮤니티 페이지, 여행 마이크로 인플루언서 타겟 아웃리치. 전략, 조율 및 월간 보고 포함.', '₫2,000,000/월', '₫5,000,000–₫20,000,000/월'],
    ],

    contractTitle: '계약 조건',
    contractItems: [
      { icon: '📅', label: '연간 약정', body: '12개월 계약으로 운영합니다. 이를 통해 단기 계약으로는 얻을 수 없는 복리적 SEO 및 AI 검색 결과를 제공합니다 — 순위는 몇 주가 아닌 몇 달에 걸쳐 구축됩니다. 또한 첫날부터 귀하의 계정에 완전히 투자할 수 있습니다.' },
      { icon: '🛡️', label: '90일 만족 보장', body: '결과에 충분히 자신있어 보증합니다. 처음 90일 내에 Google 가시성, Maps 존재감 또는 웹사이트 트래픽에서 측정 가능한 개선이 없으면 30일 서면 통보로 계약을 종료할 수 있습니다. 위약금 없습니다.' },
      { icon: '🔒', label: '설정 비용은 환불 불가', body: '분석 및 구축 일회성 비용(₫5,000,000)은 월간 관계가 시작되기 전에 완료된 실제 작업을 포함합니다. 이 비용은 종료 시점에 관계없이 환불되지 않습니다 — 양측 모두에게 공정합니다.' },
      { icon: '📊', label: '"측정 가능한 개선"의 의미', body: '처음부터 명확하게 정의합니다: Google Search Console 노출 성장, Google Maps 프로필 조회 및 조치, 그리고 유기적 검색에 기인한 최소 하나의 추적 가능한 문의 또는 방문. 킥오프 시 기준선을 설정하여 모호함이 없도록 합니다.' },
      ],

    priceTitle: '투자 요약',
    priceNote: '모든 가격은 베트남 동(VND) 기준. 시장 금액은 다낭 및 호치민시 에이전시 가격 기준 2025년. NYN Impact 가격은 에이전시 간접비 없는 AI 지원 서비스를 반영합니다.',
    annualSaving: '12개월 계약에는 1개월 무료 포함 — 월별 결제 대비 ₫5,000,000 절감.',

    priceRows: [
      { section: '일회성', label: '전체 분석, 연구, 경쟁 감사 + 웹사이트 디자인 & 개발', market: '₫28,000,000–₫75,000,000', nyn: '₫5,000,000', note: '환불 불가. 작업 즉시 시작.' },
      { section: '월간', label: '호스팅 + SEO + 근처 + AI + 경쟁 모니터링', market: '₫10,000,000–₫25,000,000/월', nyn: '₫5,000,000/월', note: '12개월 계약. 90일 만족 탈출 조항.' },
      { section: '추가', label: '리뷰 관리 & 성장', market: '₫3,000,000–₫8,000,000/월', nyn: '₫1,500,000/월', note: '30일 통보로 언제든 취소 가능.' },
      { section: '추가', label: '소셜 미디어 콘텐츠 — 30개 게시물/월', market: '₫8,000,000–₫15,000,000/월', nyn: '₫3,000,000/월', note: '30일 통보로 언제든 취소 가능.' },
      { section: '추가', label: '인플루언서 & 외국인 전략', market: '₫5,000,000–₫20,000,000/월', nyn: '₫2,000,000/월', note: '30일 통보로 언제든 취소 가능.' },
      { section: '전체 번들', label: '모두 — 코어 + 3개 추가 서비스', market: '₫26,000,000–₫68,000,000/월', nyn: '₫11,500,000/월', note: '최고의 가성비. 일회성 비용은 여전히 적용.' },
    ],

    roiTitle: '투자 수익률',
    roiItems: [
      { label: '손익분기점', value: '< 1개월', note: '₫25M/월의 도매 호텔 계정 하나로 전체 연간 투자 비용 충당' },
      { label: '1년차 — 소매만', value: '₫37M+', note: '월 5명의 새 단골이 ₫80K/방문으로 복리, 보수적 모델' },
      { label: '1년차 — 도매 포함', value: '₫300M–₫600M+', note: '개선된 가시성을 통해 추가된 호텔 또는 레스토랑 도매 계정 2–3개' },
    ],

    cta: '다낭 프랑스 베이커리 카테고리를 장악할 준비가 되셨나요?',
    ctaContact: 'NYN Impact 문의',
  },

  // ── RUSSIAN ───────────────────────────────────────────────────────────────
  ru: {
    flag: '🇷🇺', label: 'Русский',
    headline: 'Почему нужно менять сайт?',
    sub: 'Бизнес-предложение для Le Bordeaux Bakery — подготовлено NYN Impact',
    tagline: '"Единственная французская оптовая пекарня в Дананге невидима в интернете. Давайте это исправим."',

    cvTitle: 'Реальная ценность нового клиента',
    cvBody: 'Кофе и выпечка в Le Bordeaux стоят около ₫80 000. Немного в отдельности. Но клиенты не приходят один раз — они становятся постоянными. А постоянные клиенты накапливаются.',
    cvTable: [
      ['Месяц', 'Новые клиенты', 'Всего постоянных', 'Выручка за месяц', 'Нарастающий итог'],
      ['Месяц 1', '+5', '5', '₫400 000', '₫400 000'],
      ['Месяц 2', '+5', '10', '₫800 000', '₫1 200 000'],
      ['Месяц 3', '+5', '15', '₫1 200 000', '₫2 400 000'],
      ['Месяц 6', '+5', '30', '₫2 400 000', '₫10 800 000'],
      ['Месяц 12', '+5', '60', '₫4 800 000', '₫37 200 000'],
    ],
    cvNote: 'Консервативная модель: 1 визит/месяц на клиента по ₫80 000 в среднем. Не включает сэндвичи, напитки, торты, групповые заказы и друзей. Реальные расходы за визит обычно ₫120 000–₫200 000.',
    cvBonus: [
      '📱 Каждый новый постоянный клиент — потенциальный пост в соцсетях; статус «культовой пекарни» создаётся постоянными клиентами, а не туристами',
      '🤝 Сети экспатов и фудблогеров распространяются органически, как только у пекарни появляется искомая онлайн-идентичность',
      '🏨 Каждый розничный посетитель — потенциальный оптовый клиент: покупатели завтраков для отелей и владельцы кафе тоже едят здесь',
    ],

    probTitle: 'Проблема: вы невидимы',
    probItems: [
      ['Google не находит вас', 'Текущий сайт — JavaScript-приложение, которое Google может проиндексировать как пустую страницу. Вы фактически отсутствуете в результатах поиска.'],
      ['AI-поиск ничего не возвращает', 'Когда туристы спрашивают ChatGPT «лучшая пекарня в Дананге», Le Bordeaux не появляется. AI-поиск — самый быстрорастущий канал в 2025 году.'],
      ['Нет сигналов "рядом со мной"', 'Нет гео-тегов, нет структурированных данных. Каждый запрос "пекарня рядом" вблизи Mỹ Đa Đông игнорирует вас.'],
      ['Оптовое преимущество скрыто', 'Единственный оптовый поставщик французского хлеба в Дананге — похоронен в третьем абзаце. Отели и рестораны не могут вас найти, когда хотят сделать заказ.'],
      ['Категория не занята', 'У Paris Levain (#3 TripAdvisor) нет сайта. У Pâtisserie de Lux тоже нет. Тот, кто займёт позиции первым, владеет категорией навсегда.'],
    ],

    solTitle: 'Что даёт NYN Impact',
    oneTimeLabel: 'ЕДИНОВРЕМЕННО — Анализ, Исследование & Разработка',
    solItems: [
      ['Первичный анализ', 'Полный аудит текущего цифрового присутствия — что проиндексировано, что сломано, где пробелы.'],
      ['Маркетинговое исследование', 'Анализ объёма запросов, поведение туристов и экспатов в Дананге, карта возможностей по ключевым словам.'],
      ['Конкурентный анализ', 'Каждая французская пекарня в Дананге: веб-присутствие, отзывы, SEO-пробелы, ваши устойчивые преимущества.'],
      ['Дизайн и разработка сайта', 'Премиальный Next.js сайт — кинематографические анимации, многоязычность (EN/FR/VN/KR/RU), Schema.org, интеграция Grab, готов к AI-поиску.'],
    ],
    ongoingLabel: 'ЕЖЕМЕСЯЧНО — Включено в основной пакет',
    ongoingItems: [
      ['Безопасный хостинг', 'Корпоративный хостинг Vercel — доступность 99,99%, глобальный CDN, никакого обслуживания с вашей стороны.'],
      ['Поисковая оптимизация', 'Непрерывное таргетирование ключевых слов и мониторинг технического состояния для роста позиций в Google месяц за месяцем.'],
      ['Оптимизация "рядом со мной"', 'Управление Google Business Profile, локальные цитирования, сигналы Maps — чтобы туристы нашли вас сразу по прилёту.'],
      ['Оптимизация для AI-поиска', 'FAQ-схемы и структурированные данные, которые вводят Le Bordeaux в ответы ChatGPT, Perplexity и Google AI.'],
      ['Мониторинг конкурентов', 'Ежемесячное наблюдение за действиями конкурентов. Если Paris Levain запустит сайт — вы узнаете мгновенно.'],
    ],
    optLabel: 'ДОПОЛНИТЕЛЬНЫЕ УСЛУГИ — Каждая с независимой ценой',
    optItems: [
      ['Управление и рост отзывов', 'Систематические кампании для увеличения числа отзывов в Google и рейтинга. QR-коды на кассе, последовательности напоминаний, управление ответами.', '₫1 500 000/мес', '₫3 000 000–₫8 000 000/мес'],
      ['Контент для соцсетей — 30 постов/месяц', 'Профессиональный контент-план французской пекарни. Концепции фото, подписи, планирование и выполнение — 30 постов в месяц на ваших аккаунтах.', '₫3 000 000/мес', '₫8 000 000–₫15 000 000/мес'],
      ['Стратегия инфлюенсеров и экспатов', 'Целевой охват фудблогеров Дананга, страниц экспат-сообществ и тревел-микроинфлюенсеров. Стратегия, координация и ежемесячный отчёт включены.', '₫2 000 000/мес', '₫5 000 000–₫20 000 000/мес'],
    ],

    contractTitle: 'Условия Соглашения',
    contractItems: [
      { icon: '📅', label: 'Годовое обязательство', body: 'Мы работаем по 12-месячному соглашению. Это даёт вам накопительные результаты SEO и AI-поиска, которые краткосрочные контракты не могут обеспечить — позиции строятся месяцами, а не неделями. Это также позволяет нам полностью инвестировать в ваш аккаунт с первого дня.' },
      { icon: '🛡️', label: 'Гарантия удовлетворённости 90 дней', body: 'Мы достаточно уверены в результатах, чтобы их гарантировать. Если в первые 90 дней вы не увидите измеримого улучшения видимости в Google, присутствия на Maps или трафика сайта — вы можете выйти из соглашения с письменным уведомлением за 30 дней. Без штрафов.' },
      { icon: '🔒', label: 'Плата за настройку не возвращается', body: 'Единовременная плата за анализ и разработку (₫5 000 000) покрывает реальную работу, выполненную до начала ежемесячных отношений. Этот сбор не возвращается независимо от времени выхода — что справедливо для обеих сторон.' },
      { icon: '📊', label: 'Что означает "измеримое улучшение"', body: 'Мы определяем это чётко с самого начала: рост показов Google Search Console, просмотры и действия в профиле Google Maps, и хотя бы один отслеживаемый запрос или визит, связанный с органическим поиском. Базовый уровень устанавливается на старте, чтобы не было неопределённости.' },
    ],

    priceTitle: 'Сводка инвестиций',
    priceNote: 'Все цены в вьетнамских донгах (VND). Рыночные ставки основаны на ценах агентств Дананга и Хошимина, 2025 год. Цены NYN Impact отражают доставку с поддержкой ИИ без агентских накладных расходов.',
    annualSaving: 'Годовое соглашение включает 1 бесплатный месяц — экономия ₫5 000 000 по сравнению с ежемесячной оплатой.',

    priceRows: [
      { section: 'ЕДИНОВРЕМЕННО', label: 'Полный анализ, исследование, конкурентный аудит + дизайн и разработка сайта', market: '₫28 000 000–₫75 000 000', nyn: '₫5 000 000', note: 'Не возвращается. Работа начинается немедленно.' },
      { section: 'ЕЖЕМЕСЯЧНО', label: 'Хостинг + SEO + "Рядом" + AI + Мониторинг конкурентов', market: '₫10 000 000–₫25 000 000/мес', nyn: '₫5 000 000/мес', note: '12-месячное соглашение. Гарантийный выход через 90 дней.' },
      { section: 'ДОПЛАТА', label: 'Управление и рост отзывов', market: '₫3 000 000–₫8 000 000/мес', nyn: '₫1 500 000/мес', note: 'Отменить в любое время с уведомлением за 30 дней.' },
      { section: 'ДОПЛАТА', label: 'Контент соцсетей — 30 постов/месяц', market: '₫8 000 000–₫15 000 000/мес', nyn: '₫3 000 000/мес', note: 'Отменить в любое время с уведомлением за 30 дней.' },
      { section: 'ДОПЛАТА', label: 'Стратегия инфлюенсеров и экспатов', market: '₫5 000 000–₫20 000 000/мес', nyn: '₫2 000 000/мес', note: 'Отменить в любое время с уведомлением за 30 дней.' },
      { section: 'ПОЛНЫЙ ПАКЕТ', label: 'Всё — Основной пакет + 3 доплаты', market: '₫26 000 000–₫68 000 000/мес', nyn: '₫11 500 000/мес', note: 'Лучшая ценность. Единовременная плата всё равно применяется.' },
    ],

    roiTitle: 'Возврат на инвестиции',
    roiItems: [
      { label: 'Точка безубыточности', value: '< 1 месяца', note: 'Один оптовый гостиничный аккаунт на ₫25M/мес покрывает все годовые инвестиции' },
      { label: 'Год 1 — только розница', value: '₫37M+', note: 'Всего 5 новых постоянных/мес, накапливающихся по ₫80K/визит, консервативная модель' },
      { label: 'Год 1 — с оптом', value: '₫300M–₫600M+', note: '2–3 оптовых аккаунта отелей или ресторанов, добавленных благодаря улучшенной видимости' },
    ],

    cta: 'Готовы занять категорию французских пекарен в Дананге?',
    ctaContact: 'Связаться с NYN Impact',
  },
}

const LANGS = ['en', 'fr', 'vn', 'kr', 'ru']

// ─────────────────────────────────────────────────────────────────────────────
// UI COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────
function DataTable({ headers, rows }) {
  return (
    <div style={{ overflowX: 'auto', borderRadius: 8, border: `1px solid ${GOLD}33` }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
        <thead>
          <tr style={{ background: LDARK }}>
            {headers.map((h, i) => (
              <th key={i} style={{ padding: '10px 14px', color: GOLD, fontWeight: 700, textAlign: i === 0 ? 'left' : 'center', borderBottom: `1px solid ${GOLD}44`, whiteSpace: 'nowrap' }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => {
            const isLast = ri === rows.length - 1
            return (
              <tr key={ri} style={{ background: isLast ? '#1a3a28' : ri % 2 === 0 ? '#0a0a0a' : '#111' }}>
                {row.map((val, ci) => (
                  <td key={ci} style={{ padding: '9px 14px', color: isLast ? '#7ec89a' : ci === 0 ? CREAM : '#aaa', fontWeight: isLast ? 700 : ci === 0 ? 600 : 400, textAlign: ci === 0 ? 'left' : 'center', borderBottom: '1px solid #1a1a1a' }}>
                    {val}
                  </td>
                ))}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

function Section({ title, children, accent = false }) {
  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} style={{ marginBottom: 56 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
        <div style={{ width: 4, height: 28, background: accent ? GOLD : GOLD, borderRadius: 2, flexShrink: 0 }} />
        <h2 style={{ color: accent ? GOLD : CREAM, fontSize: 22, fontWeight: 700, margin: 0, fontFamily: 'Arial, sans-serif', letterSpacing: '0.02em' }}>{title}</h2>
      </div>
      {children}
    </motion.div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN PAGE
// ─────────────────────────────────────────────────────────────────────────────
export default function WhyChange() {
  const [activeLang, setActiveLang] = useState('en')
  const C = CONTENT[activeLang]

  return (
    <div style={{ minHeight: '100vh', background: DARK, color: CREAM, fontFamily: 'Arial, sans-serif' }}>

      {/* Header */}
      <div style={{ background: 'linear-gradient(180deg, #0E0E1A 0%, #030303 100%)', borderBottom: `1px solid ${GOLD}33`, padding: '40px 24px 32px' }}>
        <div style={{ maxWidth: 860, margin: '0 auto' }}>
          <a href="/" style={{ color: GOLD, fontSize: 12, textDecoration: 'none', letterSpacing: '0.15em', textTransform: 'uppercase', display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 28, opacity: 0.7 }}>← Le Bordeaux Bakery</a>
          <div style={{ display: 'inline-block', background: '#1a1408', border: `1px solid ${GOLD}55`, borderRadius: 6, padding: '4px 12px', fontSize: 11, color: GOLD, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 16 }}>NYN Impact · Digital Strategy</div>
          <h1 style={{ fontSize: 'clamp(28px, 5vw, 48px)', fontWeight: 300, color: CREAM, margin: '0 0 8px', letterSpacing: '0.02em', fontFamily: 'Georgia, serif' }}>{C.headline}</h1>
          <p style={{ color: '#888', fontSize: 14, margin: '0 0 20px' }}>{C.sub}</p>
          <div style={{ background: '#0d1a10', border: `1px solid ${GREEN}55`, borderRadius: 8, padding: '14px 20px', color: '#7ec89a', fontSize: 15, fontStyle: 'italic', lineHeight: 1.6 }}>{C.tagline}</div>
        </div>
      </div>

      {/* Language Tabs */}
      <div style={{ background: '#080808', borderBottom: `1px solid ${GOLD}22`, position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 860, margin: '0 auto', padding: '0 24px', display: 'flex', gap: 2, overflowX: 'auto' }}>
          {LANGS.map(lang => {
            const lc = CONTENT[lang]
            const active = lang === activeLang
            return (
              <button key={lang} onClick={() => setActiveLang(lang)} style={{ background: active ? LDARK : 'transparent', border: 'none', borderBottom: active ? `2px solid ${GOLD}` : '2px solid transparent', padding: '14px 20px', cursor: 'pointer', color: active ? GOLD : '#666', fontSize: 13, fontWeight: active ? 700 : 400, display: 'flex', alignItems: 'center', gap: 8, whiteSpace: 'nowrap', transition: 'all 0.2s', flexShrink: 0 }}>
                <span style={{ fontSize: 17 }}>{lc.flag}</span>
                <span>{lc.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Main Content */}
      <AnimatePresence mode="wait">
        <motion.div key={activeLang} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} style={{ maxWidth: 860, margin: '0 auto', padding: '48px 24px 80px' }}>

          {/* ── Customer Value ── */}
          <Section title={C.cvTitle}>
            <p style={{ color: '#aaa', lineHeight: 1.8, marginBottom: 24, fontSize: 15 }}>{C.cvBody}</p>
            <DataTable headers={C.cvTable[0]} rows={C.cvTable.slice(1)} />
            <div style={{ marginTop: 12, padding: '12px 16px', background: '#0a0f0a', border: `1px solid ${GREEN}44`, borderRadius: 8, color: '#7a9a7a', fontSize: 13, lineHeight: 1.7 }}>ℹ️ {C.cvNote}</div>
            <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {C.cvBonus.map((b, i) => (
                <div key={i} style={{ padding: '10px 16px', background: '#0d0d16', border: `1px solid ${GOLD}22`, borderRadius: 8, color: '#ccc', fontSize: 14, lineHeight: 1.6 }}>{b}</div>
              ))}
            </div>
          </Section>

          {/* ── Problem ── */}
          <Section title={C.probTitle}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {C.probItems.map(([title, body], i) => (
                <div key={i} style={{ padding: '14px 18px', background: '#130808', border: `1px solid ${RED}44`, borderRadius: 8, display: 'flex', gap: 14 }}>
                  <div style={{ color: '#cc4444', fontSize: 18, flexShrink: 0, marginTop: 1 }}>✗</div>
                  <div>
                    <div style={{ color: '#e88', fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{title}</div>
                    <div style={{ color: '#999', fontSize: 13, lineHeight: 1.7 }}>{body}</div>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          {/* ── Solution ── */}
          <Section title={C.solTitle}>
            {/* One-time */}
            <div style={{ fontSize: 11, color: GOLD, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 12, fontWeight: 700 }}>{C.oneTimeLabel}</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12, marginBottom: 28 }}>
              {C.solItems.map(([title, body], i) => (
                <div key={i} style={{ padding: '14px 18px', background: LDARK, border: `1px solid ${GOLD}33`, borderRadius: 8 }}>
                  <div style={{ color: GOLD, fontWeight: 700, fontSize: 13, marginBottom: 6 }}>{'0' + (i + 1)} · {title}</div>
                  <div style={{ color: '#999', fontSize: 13, lineHeight: 1.7 }}>{body}</div>
                </div>
              ))}
            </div>

            {/* Ongoing */}
            <div style={{ fontSize: 11, color: GOLD, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 12, fontWeight: 700 }}>{C.ongoingLabel}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 28 }}>
              {C.ongoingItems.map(([title, body], i) => (
                <div key={i} style={{ padding: '12px 18px', background: '#0d120d', border: `1px solid ${GREEN}33`, borderRadius: 8, display: 'flex', gap: 14 }}>
                  <div style={{ color: GREEN, fontSize: 16, flexShrink: 0, marginTop: 1 }}>✓</div>
                  <div>
                    <div style={{ color: '#9dd', fontWeight: 700, fontSize: 13, marginBottom: 3 }}>{title}</div>
                    <div style={{ color: '#888', fontSize: 13, lineHeight: 1.6 }}>{body}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Optional */}
            <div style={{ fontSize: 11, color: PURPLE, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 12, fontWeight: 700 }}>{C.optLabel}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {C.optItems.map(([title, body, nynPrice, mktPrice], i) => (
                <div key={i} style={{ padding: '14px 18px', background: '#100a14', border: `1px solid #6644aa44`, borderRadius: 8 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 8, marginBottom: 6 }}>
                    <div style={{ color: '#bb88ff', fontWeight: 700, fontSize: 13 }}>{title}</div>
                    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexShrink: 0 }}>
                      <span style={{ color: '#555', fontSize: 12, textDecoration: 'line-through' }}>{mktPrice}</span>
                      <span style={{ color: GOLD, fontWeight: 800, fontSize: 14, background: '#1a1408', padding: '2px 8px', borderRadius: 4, border: `1px solid ${GOLD}44` }}>{nynPrice}</span>
                    </div>
                  </div>
                  <div style={{ color: '#888', fontSize: 13, lineHeight: 1.6 }}>{body}</div>
                </div>
              ))}
            </div>
          </Section>

          {/* ── Contract Terms ── */}
          <Section title={C.contractTitle} accent={true}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {C.contractItems.map((item, i) => (
                <div key={i} style={{ padding: '18px 20px', background: LDARK, border: `1px solid ${GOLD}33`, borderRadius: 10, display: 'flex', gap: 16 }}>
                  <div style={{ fontSize: 24, flexShrink: 0 }}>{item.icon}</div>
                  <div>
                    <div style={{ color: GOLD, fontWeight: 700, fontSize: 14, marginBottom: 6 }}>{item.label}</div>
                    <div style={{ color: '#aaa', fontSize: 13, lineHeight: 1.8 }}>{item.body}</div>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          {/* ── Pricing ── */}
          <Section title={C.priceTitle} accent={true}>
            <p style={{ color: '#888', fontSize: 13, marginBottom: 16, lineHeight: 1.7 }}>{C.priceNote}</p>

            {/* Annual saving callout */}
            <div style={{ padding: '12px 18px', background: '#0d1a0d', border: `1px solid ${GREEN}55`, borderRadius: 8, color: '#7ec89a', fontSize: 14, marginBottom: 24, display: 'flex', gap: 10, alignItems: 'center' }}>
              <span style={{ fontSize: 18 }}>🎁</span>
              <span>{C.annualSaving}</span>
            </div>

            <div style={{ overflowX: 'auto', borderRadius: 8, border: `1px solid ${GOLD}33` }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                <thead>
                  <tr style={{ background: LDARK }}>
                    <th style={{ padding: '10px 14px', color: '#888', fontWeight: 600, textAlign: 'left', borderBottom: `1px solid ${GOLD}33`, width: 100 }}>Type</th>
                    <th style={{ padding: '10px 14px', color: '#888', fontWeight: 600, textAlign: 'left', borderBottom: `1px solid ${GOLD}33` }}>Service</th>
                    <th style={{ padding: '10px 14px', color: '#888', fontWeight: 600, textAlign: 'center', borderBottom: `1px solid ${GOLD}33`, whiteSpace: 'nowrap' }}>Market Rate</th>
                    <th style={{ padding: '10px 14px', color: GOLD, fontWeight: 700, textAlign: 'center', borderBottom: `1px solid ${GOLD}33`, whiteSpace: 'nowrap' }}>NYN Impact</th>
                    <th style={{ padding: '10px 14px', color: '#888', fontWeight: 600, textAlign: 'left', borderBottom: `1px solid ${GOLD}33` }}>Terms</th>
                  </tr>
                </thead>
                <tbody>
                  {C.priceRows.map((row, i) => {
                    const isBundle = row.section.includes('BUNDLE') || row.section.includes('COMPLET') || row.section.includes('GÓI') || row.section.includes('번들') || row.section.includes('ПОЛНЫЙ')
                    const bg = isBundle ? '#1a3a28' : i % 2 === 0 ? '#0a0a0a' : '#0d0d0d'
                    const labelColor = isBundle ? '#7ec89a' : CREAM
                    const nynColor = isBundle ? '#7ec89a' : GOLD
                    return (
                      <tr key={i} style={{ background: bg, borderBottom: '1px solid #1a1a1a' }}>
                        <td style={{ padding: '10px 14px', color: GOLD, fontWeight: 700, fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{row.section}</td>
                        <td style={{ padding: '10px 14px', color: labelColor, fontWeight: isBundle ? 700 : 400 }}>{row.label}</td>
                        <td style={{ padding: '10px 14px', color: '#555', textAlign: 'center', textDecoration: 'line-through', whiteSpace: 'nowrap' }}>{row.market}</td>
                        <td style={{ padding: '10px 14px', color: nynColor, fontWeight: 800, textAlign: 'center', fontSize: 15, whiteSpace: 'nowrap' }}>{row.nyn}</td>
                        <td style={{ padding: '10px 14px', color: '#666', fontSize: 12, fontStyle: 'italic' }}>{row.note}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </Section>

          {/* ── ROI ── */}
          <Section title={C.roiTitle}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
              {C.roiItems.map((item, i) => (
                <div key={i} style={{ background: LDARK, border: `1px solid ${GOLD}55`, borderRadius: 10, padding: '22px 18px', textAlign: 'center' }}>
                  <div style={{ color: '#888', fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 10 }}>{item.label}</div>
                  <div style={{ color: GOLD, fontSize: 26, fontWeight: 800, lineHeight: 1.1, marginBottom: 10 }}>{item.value}</div>
                  <div style={{ color: '#777', fontSize: 12, lineHeight: 1.6 }}>{item.note}</div>
                </div>
              ))}
            </div>
          </Section>

          {/* ── CTA ── */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: 'center', padding: '44px 28px', background: LDARK, border: `1px solid ${GOLD}44`, borderRadius: 12 }}>
            <p style={{ color: CREAM, fontSize: 18, fontWeight: 300, marginBottom: 28, fontFamily: 'Georgia, serif', fontStyle: 'italic', lineHeight: 1.5 }}>{C.cta}</p>
            <a href="mailto:contact@nynimpact.com" style={{ display: 'inline-block', background: GOLD, color: DARK, padding: '15px 40px', fontWeight: 800, fontSize: 13, letterSpacing: '0.15em', textTransform: 'uppercase', textDecoration: 'none', borderRadius: 4 }}>
              {C.ctaContact}
            </a>
            <div style={{ marginTop: 22, color: '#555', fontSize: 12, letterSpacing: '0.1em' }}>
              NYN Impact · nynimpact.com · Da Nang, Vietnam
            </div>
          </motion.div>

        </motion.div>
      </AnimatePresence>
    </div>
  )
}
