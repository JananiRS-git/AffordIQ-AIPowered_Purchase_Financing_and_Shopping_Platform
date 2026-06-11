<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>AffordIQ — AI-Powered Purchase Intelligence</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
  :root {
    --primary: #1a0f4f;
    --accent: #6c47ff;
    --accent2: #00c4a7;
    --light: #f5f3ff;
    --card: #ffffff;
    --text: #1a1a2e;
    --muted: #6b7280;
    --border: #e5e7eb;
    --success: #10b981;
    --warning: #f59e0b;
    --danger: #ef4444;
    --info: #3b82f6;
    --shadow: 0 4px 24px rgba(108,71,255,0.08);
    --shadow-lg: 0 12px 48px rgba(108,71,255,0.14);
    --radius: 14px;
    --radius-sm: 8px;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { font-family: 'Inter', sans-serif; color: var(--text); background: #fafafa; overflow-x: hidden; }
  h1, h2, h3, h4 { font-family: 'Space Grotesk', sans-serif; }

  /* NAV */
  nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    background: rgba(255,255,255,0.95); backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--border);
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 5%; height: 64px;
  }
  .nav-brand { display: flex; align-items: center; gap: 10px; text-decoration: none; }
  .nav-logo { width: 36px; height: 36px; background: linear-gradient(135deg, var(--accent), var(--accent2)); border-radius: 10px; display: flex; align-items: center; justify-content: center; color: white; font-weight: 800; font-size: 16px; font-family: 'Space Grotesk', sans-serif; }
  .nav-brand span { font-size: 20px; font-weight: 700; color: var(--primary); }
  .nav-links { display: flex; align-items: center; gap: 32px; }
  .nav-links a { text-decoration: none; color: var(--muted); font-size: 14px; font-weight: 500; transition: color 0.2s; }
  .nav-links a:hover { color: var(--accent); }
  .nav-cta { display: flex; gap: 10px; }
  .btn { padding: 9px 20px; border-radius: var(--radius-sm); font-size: 14px; font-weight: 600; cursor: pointer; border: none; transition: all 0.2s; font-family: 'Inter', sans-serif; text-decoration: none; display: inline-flex; align-items: center; gap: 6px; }
  .btn-ghost { background: transparent; color: var(--accent); border: 1.5px solid var(--accent); }
  .btn-ghost:hover { background: var(--light); }
  .btn-primary { background: var(--accent); color: white; }
  .btn-primary:hover { background: #5535e0; transform: translateY(-1px); box-shadow: 0 6px 20px rgba(108,71,255,0.3); }
  .btn-lg { padding: 14px 32px; font-size: 16px; border-radius: var(--radius); }
  .btn-success { background: var(--success); color: white; }
  .btn-success:hover { background: #059669; }
  .btn-outline { background: white; color: var(--text); border: 1.5px solid var(--border); }
  .btn-outline:hover { border-color: var(--accent); color: var(--accent); }

  /* HERO */
  .hero {
    padding: 130px 5% 80px;
    background: linear-gradient(160deg, #f5f3ff 0%, #e0f7f4 50%, #fafafa 100%);
    min-height: 90vh; display: flex; align-items: center;
  }
  .hero-inner { max-width: 1200px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center; }
  .hero-tag { display: inline-flex; align-items: center; gap: 8px; background: var(--light); border: 1px solid #d4c5ff; border-radius: 100px; padding: 6px 16px; font-size: 13px; font-weight: 600; color: var(--accent); margin-bottom: 24px; }
  .hero-tag span { width: 6px; height: 6px; background: var(--accent2); border-radius: 50%; display: inline-block; }
  .hero h1 { font-size: 52px; line-height: 1.1; font-weight: 800; color: var(--primary); margin-bottom: 20px; }
  .hero h1 em { font-style: normal; background: linear-gradient(135deg, var(--accent), var(--accent2)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
  .hero p { font-size: 18px; color: var(--muted); line-height: 1.7; margin-bottom: 36px; }
  .hero-actions { display: flex; gap: 14px; flex-wrap: wrap; }
  .hero-stats { display: flex; gap: 32px; margin-top: 40px; padding-top: 40px; border-top: 1px solid var(--border); }
  .hero-stat strong { display: block; font-size: 28px; font-weight: 800; color: var(--primary); font-family: 'Space Grotesk', sans-serif; }
  .hero-stat span { font-size: 13px; color: var(--muted); }

  /* SCORE CARD (hero right) */
  .score-showcase { position: relative; }
  .score-card { background: white; border-radius: 20px; padding: 28px; box-shadow: var(--shadow-lg); border: 1px solid var(--border); }
  .score-card-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; }
  .score-card-header h3 { font-size: 16px; font-weight: 700; color: var(--primary); }
  .badge { display: inline-flex; align-items: center; padding: 4px 12px; border-radius: 100px; font-size: 12px; font-weight: 600; }
  .badge-success { background: #d1fae5; color: #065f46; }
  .badge-warning { background: #fef3c7; color: #92400e; }
  .badge-danger { background: #fee2e2; color: #991b1b; }
  .badge-info { background: #dbeafe; color: #1e40af; }
  .badge-purple { background: #ede9fe; color: #5b21b6; }

  .score-ring-wrap { display: flex; justify-content: center; margin: 24px 0; }
  .score-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 20px; }
  .score-item { background: var(--light); border-radius: var(--radius-sm); padding: 12px 14px; }
  .score-item label { font-size: 11px; color: var(--muted); text-transform: uppercase; letter-spacing: 0.5px; display: block; margin-bottom: 4px; }
  .score-item strong { font-size: 18px; font-weight: 700; color: var(--primary); font-family: 'Space Grotesk', sans-serif; }
  .score-item span { font-size: 12px; color: var(--success); font-weight: 600; }

  .floating-badge {
    position: absolute; background: white; border-radius: 14px; box-shadow: var(--shadow);
    padding: 10px 14px; display: flex; align-items: center; gap: 8px;
    font-size: 13px; font-weight: 600; border: 1px solid var(--border);
    animation: float 3s ease-in-out infinite;
  }
  @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
  .fb-1 { top: -20px; right: 20px; animation-delay: 0s; }
  .fb-2 { bottom: -10px; left: -20px; animation-delay: 1.5s; }
  .fb-icon { width: 30px; height: 30px; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 16px; }

  /* SECTIONS */
  section { padding: 80px 5%; }
  .section-inner { max-width: 1200px; margin: 0 auto; }
  .section-tag { display: inline-block; background: var(--light); color: var(--accent); font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; padding: 6px 14px; border-radius: 100px; margin-bottom: 16px; }
  .section-title { font-size: 38px; font-weight: 800; color: var(--primary); margin-bottom: 14px; line-height: 1.2; }
  .section-sub { font-size: 17px; color: var(--muted); max-width: 560px; line-height: 1.7; }
  .text-center { text-align: center; }
  .text-center .section-sub { margin: 0 auto; }

  /* FEATURES TABS */
  .features-bg { background: white; }
  .tabs-wrap { margin-top: 48px; }
  .tab-nav { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 36px; }
  .tab-btn {
    padding: 10px 20px; border-radius: 100px; font-size: 13px; font-weight: 600;
    cursor: pointer; border: 1.5px solid var(--border); background: white;
    color: var(--muted); transition: all 0.2s; font-family: 'Inter', sans-serif;
  }
  .tab-btn.active { background: var(--accent); color: white; border-color: var(--accent); }
  .tab-btn:hover:not(.active) { border-color: var(--accent); color: var(--accent); }
  .tab-panel { display: none; }
  .tab-panel.active { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: center; }
  .tab-content h3 { font-size: 26px; font-weight: 700; color: var(--primary); margin-bottom: 12px; }
  .tab-content p { color: var(--muted); line-height: 1.7; margin-bottom: 24px; }
  .feature-list { list-style: none; display: flex; flex-direction: column; gap: 12px; }
  .feature-list li { display: flex; align-items: flex-start; gap: 10px; font-size: 14px; color: var(--text); }
  .feature-list li::before { content: "✓"; width: 20px; height: 20px; background: #d1fae5; color: var(--success); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; flex-shrink: 0; margin-top: 1px; }
  .tab-visual { background: var(--light); border-radius: 20px; padding: 28px; min-height: 300px; display: flex; flex-direction: column; gap: 12px; }

  /* SEARCH DEMO */
  .search-section { background: linear-gradient(135deg, var(--primary) 0%, #2d1b8a 100%); color: white; }
  .search-section .section-title { color: white; }
  .search-section .section-sub { color: rgba(255,255,255,0.7); }
  .search-box { background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.15); border-radius: 16px; padding: 6px 6px 6px 20px; display: flex; align-items: center; gap: 12px; max-width: 600px; margin: 36px 0; }
  .search-box input { background: none; border: none; outline: none; color: white; font-size: 15px; flex: 1; font-family: 'Inter', sans-serif; }
  .search-box input::placeholder { color: rgba(255,255,255,0.5); }
  .product-results { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
  .product-card { background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.12); border-radius: 16px; padding: 20px; transition: all 0.2s; cursor: pointer; }
  .product-card:hover { background: rgba(255,255,255,0.14); transform: translateY(-2px); }
  .product-card .platform { font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: rgba(255,255,255,0.5); margin-bottom: 8px; font-weight: 700; }
  .product-card .price { font-size: 26px; font-weight: 800; color: white; font-family: 'Space Grotesk', sans-serif; }
  .product-card .rating { display: flex; align-items: center; gap: 4px; margin-top: 6px; font-size: 13px; color: rgba(255,255,255,0.7); }
  .product-card .stars { color: #fbbf24; }
  .product-card.best { border: 2px solid var(--accent2); position: relative; }
  .best-tag { position: absolute; top: -10px; left: 50%; transform: translateX(-50%); background: var(--accent2); color: var(--primary); font-size: 10px; font-weight: 800; padding: 3px 12px; border-radius: 100px; white-space: nowrap; text-transform: uppercase; letter-spacing: 0.5px; }

  /* LOAN / EMI */
  .calculator-wrap { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin-top: 48px; }
  .calc-card { background: white; border-radius: 20px; border: 1px solid var(--border); padding: 28px; box-shadow: var(--shadow); }
  .calc-card h3 { font-size: 18px; font-weight: 700; color: var(--primary); margin-bottom: 24px; display: flex; align-items: center; gap: 8px; }
  .calc-icon { width: 36px; height: 36px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 18px; }
  .form-group { margin-bottom: 16px; }
  .form-group label { display: block; font-size: 13px; font-weight: 600; color: var(--text); margin-bottom: 6px; }
  .form-group select, .form-group input[type="number"], .form-group input[type="text"] {
    width: 100%; padding: 10px 14px; border: 1.5px solid var(--border); border-radius: var(--radius-sm);
    font-size: 14px; font-family: 'Inter', sans-serif; color: var(--text);
    background: white; outline: none; transition: border-color 0.2s;
  }
  .form-group select:focus, .form-group input:focus { border-color: var(--accent); }
  .result-box { background: var(--light); border-radius: 12px; padding: 18px; margin-top: 20px; }
  .result-row { display: flex; justify-content: space-between; align-items: center; padding: 8px 0; border-bottom: 1px solid #e5e7eb; }
  .result-row:last-child { border-bottom: none; }
  .result-row label { font-size: 13px; color: var(--muted); }
  .result-row strong { font-size: 16px; font-weight: 700; color: var(--primary); font-family: 'Space Grotesk', sans-serif; }
  .result-row.total strong { color: var(--accent); font-size: 20px; }

  .loan-form { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .loan-form .span-2 { grid-column: span 2; }
  .probability-bar { height: 10px; background: #e5e7eb; border-radius: 100px; overflow: hidden; margin: 8px 0; }
  .probability-fill { height: 100%; border-radius: 100px; background: linear-gradient(90deg, var(--accent), var(--accent2)); transition: width 0.8s ease; }
  .eligibility-result { text-align: center; padding: 20px 0; }
  .eligibility-result .big-pct { font-size: 48px; font-weight: 800; color: var(--accent); font-family: 'Space Grotesk', sans-serif; }
  .eligibility-result .status-text { font-size: 16px; font-weight: 700; margin-top: 6px; }

  /* AFFORDABILITY */
  .afford-section { background: #fafbff; }
  .afford-grid { display: grid; grid-template-columns: 1.2fr 1fr; gap: 48px; align-items: start; margin-top: 48px; }
  .afford-card { background: white; border: 1px solid var(--border); border-radius: 20px; padding: 32px; box-shadow: var(--shadow); }
  .score-display { text-align: center; margin: 24px 0; }
  .score-number { font-size: 64px; font-weight: 800; font-family: 'Space Grotesk', sans-serif; background: linear-gradient(135deg, var(--accent), var(--accent2)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
  .score-label { font-size: 14px; color: var(--muted); margin-top: 4px; }
  .risk-bars { margin-top: 24px; }
  .risk-bar-item { margin-bottom: 14px; }
  .risk-bar-item label { display: flex; justify-content: space-between; font-size: 13px; color: var(--text); margin-bottom: 6px; font-weight: 500; }
  .risk-bar-item label span { color: var(--muted); font-weight: 400; }
  .bar-track { height: 8px; background: #f0f0f0; border-radius: 100px; overflow: hidden; }
  .bar-fill { height: 100%; border-radius: 100px; transition: width 0.6s; }
  .bar-green { background: var(--success); }
  .bar-blue { background: var(--info); }
  .bar-amber { background: var(--warning); }
  .bar-red { background: var(--danger); }

  .alternatives { display: flex; flex-direction: column; gap: 12px; margin-top: 16px; }
  .alt-item { background: white; border: 1px solid var(--border); border-radius: 12px; padding: 14px 16px; display: flex; justify-content: space-between; align-items: center; transition: all 0.2s; cursor: pointer; }
  .alt-item:hover { border-color: var(--accent); box-shadow: 0 4px 16px rgba(108,71,255,0.08); }
  .alt-item-left h4 { font-size: 14px; font-weight: 600; color: var(--text); }
  .alt-item-left span { font-size: 12px; color: var(--muted); }
  .alt-price { font-size: 18px; font-weight: 700; color: var(--primary); font-family: 'Space Grotesk', sans-serif; }
  .alt-save { font-size: 11px; color: var(--success); font-weight: 600; }

  /* BUY NOW SCORE */
  .buynow-section { background: white; }
  .buynow-inner { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center; }
  .buynow-card { background: linear-gradient(160deg, var(--primary) 0%, #1e3a8a 100%); border-radius: 24px; padding: 36px; color: white; position: relative; overflow: hidden; }
  .buynow-card::before { content: ''; position: absolute; top: -60px; right: -60px; width: 200px; height: 200px; background: rgba(108,71,255,0.3); border-radius: 50%; }
  .buynow-big { font-size: 96px; font-weight: 900; font-family: 'Space Grotesk', sans-serif; line-height: 1; position: relative; }
  .buynow-out-of { font-size: 24px; color: rgba(255,255,255,0.5); }
  .buynow-label { font-size: 18px; font-weight: 700; margin: 12px 0; }
  .buynow-rec { display: inline-block; background: var(--accent2); color: var(--primary); padding: 6px 18px; border-radius: 100px; font-size: 13px; font-weight: 800; margin-bottom: 24px; }
  .buynow-reasons { list-style: none; display: flex; flex-direction: column; gap: 8px; }
  .buynow-reasons li { display: flex; align-items: center; gap: 10px; font-size: 14px; color: rgba(255,255,255,0.85); }
  .buynow-reasons li .dot { width: 8px; height: 8px; background: var(--accent2); border-radius: 50%; flex-shrink: 0; }
  .buynow-factors { display: flex; flex-direction: column; gap: 20px; }
  .factor-row { display: flex; align-items: center; gap: 16px; }
  .factor-icon { width: 48px; height: 48px; border-radius: 14px; display: flex; align-items: center; justify-content: center; font-size: 22px; flex-shrink: 0; }
  .factor-row h4 { font-size: 15px; font-weight: 600; color: var(--primary); }
  .factor-row p { font-size: 13px; color: var(--muted); margin-top: 2px; }

  /* PRICE FORECAST */
  .forecast-section { background: #f9fafb; }
  .forecast-card { background: white; border-radius: 20px; border: 1px solid var(--border); padding: 28px; box-shadow: var(--shadow); margin-top: 40px; }
  .forecast-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 24px; flex-wrap: wrap; gap: 16px; }
  .forecast-pills { display: flex; gap: 8px; }
  .forecast-pill { padding: 6px 16px; border-radius: 100px; font-size: 13px; font-weight: 600; cursor: pointer; border: 1.5px solid var(--border); background: white; color: var(--muted); transition: all 0.2s; }
  .forecast-pill.active { background: var(--accent); color: white; border-color: var(--accent); }
  .chart-area { position: relative; height: 220px; }
  .svg-chart { width: 100%; height: 100%; }
  .forecast-summary { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 20px; }
  .forecast-stat { background: var(--light); border-radius: 12px; padding: 16px; text-align: center; }
  .forecast-stat label { font-size: 12px; color: var(--muted); display: block; margin-bottom: 4px; font-weight: 500; }
  .forecast-stat strong { font-size: 20px; font-weight: 800; font-family: 'Space Grotesk', sans-serif; color: var(--primary); }
  .forecast-stat span { font-size: 12px; font-weight: 600; margin-top: 2px; display: block; }

  /* MANAGER SECTION */
  .manager-section { background: white; }
  .manager-dash { background: #f8f9ff; border-radius: 20px; border: 1px solid var(--border); overflow: hidden; margin-top: 40px; }
  .dash-sidebar { background: var(--primary); padding: 24px; display: flex; flex-direction: column; gap: 6px; }
  .dash-nav-item { padding: 10px 14px; border-radius: 10px; color: rgba(255,255,255,0.6); font-size: 14px; font-weight: 500; cursor: pointer; display: flex; align-items: center; gap: 10px; transition: all 0.2s; }
  .dash-nav-item.active, .dash-nav-item:hover { background: rgba(255,255,255,0.1); color: white; }
  .dash-main { padding: 24px; }
  .dash-layout { display: grid; grid-template-columns: 200px 1fr; }
  .apps-table { width: 100%; border-collapse: collapse; }
  .apps-table th { font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; color: var(--muted); padding: 10px 14px; text-align: left; border-bottom: 1px solid var(--border); font-weight: 600; }
  .apps-table td { padding: 14px 14px; font-size: 14px; border-bottom: 1px solid #f0f0f0; vertical-align: middle; }
  .apps-table tr:last-child td { border-bottom: none; }
  .apps-table tr:hover td { background: #fafbff; }
  .action-btns { display: flex; gap: 6px; }
  .btn-sm { padding: 5px 12px; font-size: 12px; border-radius: 6px; }

  /* DOCS UPLOAD */
  .upload-section { background: var(--light); }
  .upload-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; margin-top: 36px; }
  .upload-item { background: white; border: 2px dashed var(--border); border-radius: 16px; padding: 28px; text-align: center; cursor: pointer; transition: all 0.2s; }
  .upload-item:hover { border-color: var(--accent); background: #faf8ff; }
  .upload-icon { font-size: 32px; margin-bottom: 12px; }
  .upload-item h4 { font-size: 15px; font-weight: 600; color: var(--text); margin-bottom: 4px; }
  .upload-item p { font-size: 13px; color: var(--muted); }
  .upload-item.uploaded { border-style: solid; border-color: var(--success); background: #f0fdf4; }
  .upload-item.uploaded .upload-icon { color: var(--success); }

  /* HOW IT WORKS */
  .how-section { background: #f9fafb; }
  .steps { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; margin-top: 48px; position: relative; }
  .steps::before { content: ''; position: absolute; top: 28px; left: 8%; right: 8%; height: 2px; background: linear-gradient(90deg, var(--accent), var(--accent2)); z-index: 0; }
  .step { text-align: center; position: relative; z-index: 1; }
  .step-num { width: 56px; height: 56px; border-radius: 50%; background: white; border: 3px solid var(--accent); display: flex; align-items: center; justify-content: center; font-size: 20px; font-weight: 800; color: var(--accent); margin: 0 auto 20px; font-family: 'Space Grotesk', sans-serif; box-shadow: 0 4px 16px rgba(108,71,255,0.15); }
  .step h4 { font-size: 16px; font-weight: 700; color: var(--primary); margin-bottom: 8px; }
  .step p { font-size: 13px; color: var(--muted); line-height: 1.6; }

  /* FOOTER */
  footer { background: var(--primary); color: rgba(255,255,255,0.7); padding: 60px 5% 32px; }
  .footer-inner { max-width: 1200px; margin: 0 auto; }
  .footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 48px; margin-bottom: 48px; }
  .footer-brand p { font-size: 14px; line-height: 1.7; margin-top: 12px; color: rgba(255,255,255,0.5); }
  .footer-col h4 { color: white; font-size: 14px; font-weight: 700; margin-bottom: 16px; font-family: 'Space Grotesk', sans-serif; }
  .footer-col ul { list-style: none; display: flex; flex-direction: column; gap: 10px; }
  .footer-col ul li a { color: rgba(255,255,255,0.5); text-decoration: none; font-size: 14px; transition: color 0.2s; }
  .footer-col ul li a:hover { color: white; }
  .footer-bottom { border-top: 1px solid rgba(255,255,255,0.1); padding-top: 24px; display: flex; justify-content: space-between; font-size: 13px; align-items: center; }
  .footer-bottom .nav-logo { background: rgba(255,255,255,0.1); }

  /* MODAL */
  .modal-overlay { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 1000; align-items: center; justify-content: center; padding: 20px; }
  .modal-overlay.open { display: flex; }
  .modal { background: white; border-radius: 20px; padding: 32px; max-width: 480px; width: 100%; max-height: 90vh; overflow-y: auto; position: relative; }
  .modal h2 { font-size: 22px; font-weight: 800; color: var(--primary); margin-bottom: 20px; }
  .modal-close { position: absolute; top: 20px; right: 20px; background: none; border: none; font-size: 24px; cursor: pointer; color: var(--muted); line-height: 1; }
  .tab-auth { display: flex; border-bottom: 2px solid var(--border); margin-bottom: 24px; }
  .tab-auth button { flex: 1; padding: 12px; background: none; border: none; font-size: 15px; font-weight: 600; cursor: pointer; color: var(--muted); transition: all 0.2s; font-family: 'Inter', sans-serif; border-bottom: 2px solid transparent; margin-bottom: -2px; }
  .tab-auth button.active { color: var(--accent); border-bottom-color: var(--accent); }

  /* TOAST */
  .toast { position: fixed; bottom: 24px; right: 24px; background: var(--primary); color: white; padding: 14px 20px; border-radius: 12px; font-size: 14px; font-weight: 500; transform: translateY(80px); opacity: 0; transition: all 0.3s; z-index: 9999; display: flex; align-items: center; gap: 8px; box-shadow: var(--shadow-lg); }
  .toast.show { transform: translateY(0); opacity: 1; }

  @media (max-width: 768px) {
    .hero-inner, .tab-panel.active, .calculator-wrap, .afford-grid, .buynow-inner, .dash-layout { grid-template-columns: 1fr; }
    .hero h1 { font-size: 36px; }
    .product-results { grid-template-columns: 1fr; }
    .steps { grid-template-columns: 1fr 1fr; }
    .steps::before { display: none; }
    .footer-grid { grid-template-columns: 1fr 1fr; }
    .nav-links { display: none; }
    .upload-grid { grid-template-columns: 1fr; }
    .loan-form { grid-template-columns: 1fr; }
    .loan-form .span-2 { grid-column: span 1; }
    .forecast-summary { grid-template-columns: 1fr 1fr; }
    .score-grid { grid-template-columns: 1fr; }
  }
</style>
</head>
<body>

<!-- NAV -->
<nav>
  <a class="nav-brand" href="#">
    <div class="nav-logo">AI</div>
    <span>AffordIQ</span>
  </a>
  <div class="nav-links">
    <a href="#search">Search</a>
    <a href="#calculator">Calculator</a>
    <a href="#affordability">Affordability</a>
    <a href="#forecast">Forecast</a>
    <a href="#manager">Manager</a>
  </div>
  <div class="nav-cta">
    <button class="btn btn-ghost" onclick="openModal('login')">Login</button>
    <button class="btn btn-primary" onclick="openModal('register')">Get Started</button>
  </div>
</nav>

<!-- HERO -->
<section class="hero" id="hero">
  <div class="hero-inner">
    <div>
      <div class="hero-tag"><span></span> AI-Powered Purchase Intelligence</div>
      <h1>Buy Smarter.<br><em>Not Harder.</em></h1>
      <p>AffordIQ combines real-time price comparison, loan prediction, EMI planning, and AI-driven affordability scoring so you always know when and what to buy — and whether you can truly afford it.</p>
      <div class="hero-actions">
        <a href="#search" class="btn btn-primary btn-lg">🔍 Search Products</a>
        <a href="#calculator" class="btn btn-ghost btn-lg">Calculate EMI</a>
      </div>
      <div class="hero-stats">
        <div class="hero-stat"><strong>4+</strong><span>Platforms</span></div>
        <div class="hero-stat"><strong>87%</strong><span>Accuracy</span></div>
        <div class="hero-stat"><strong>₹2K+</strong><span>Avg Savings</span></div>
        <div class="hero-stat"><strong>6</strong><span>AI Modules</span></div>
      </div>
    </div>
    <div class="score-showcase">
      <div class="floating-badge fb-1"><div class="fb-icon" style="background:#d1fae5">✓</div><div><div style="font-size:11px;color:var(--muted)">Loan Status</div><div style="color:var(--success)">Eligible — 91%</div></div></div>
      <div class="score-card">
        <div class="score-card-header">
          <h3>Buy Now Score</h3>
          <span class="badge badge-success">Strongly Recommended</span>
        </div>
        <div class="score-ring-wrap">
          <svg width="180" height="180" viewBox="0 0 180 180">
            <circle cx="90" cy="90" r="70" fill="none" stroke="#f0f0f0" stroke-width="14"/>
            <circle cx="90" cy="90" r="70" fill="none" stroke="url(#scoreGrad)" stroke-width="14"
              stroke-linecap="round" stroke-dasharray="439.8" stroke-dashoffset="39.6"
              transform="rotate(-90 90 90)"/>
            <defs>
              <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#6c47ff"/>
                <stop offset="100%" stop-color="#00c4a7"/>
              </linearGradient>
            </defs>
            <text x="90" y="82" text-anchor="middle" font-size="36" font-weight="800" fill="#1a0f4f" font-family="Space Grotesk,sans-serif">92</text>
            <text x="90" y="105" text-anchor="middle" font-size="13" fill="#6b7280" font-family="Inter,sans-serif">/100</text>
          </svg>
        </div>
        <div class="score-grid">
          <div class="score-item"><label>Best Price</label><strong>₹76,499</strong><span>↓ Flipkart</span></div>
          <div class="score-item"><label>EMI (12mo)</label><strong>₹7,208</strong><span>Interest 8.5%</span></div>
          <div class="score-item"><label>Affordability</label><strong>88/100</strong><span>Safe Purchase</span></div>
          <div class="score-item"><label>30d Forecast</label><strong>₹73,800</strong><span style="color:var(--danger)">↓ ₹2,699</span></div>
        </div>
      </div>
      <div class="floating-badge fb-2"><div class="fb-icon" style="background:#dbeafe">📈</div><div><div style="font-size:11px;color:var(--muted)">Price in 30 days</div><div style="color:var(--info)">Expected ↓ ₹2,699</div></div></div>
    </div>
  </div>
</section>

<!-- HOW IT WORKS -->
<section class="how-section">
  <div class="section-inner">
    <div class="text-center">
      <span class="section-tag">How It Works</span>
      <h2 class="section-title">From Search to Smart Purchase in 4 Steps</h2>
      <p class="section-sub">AffordIQ walks you through every decision — powered by live data and machine learning.</p>
    </div>
    <div class="steps">
      <div class="step"><div class="step-num">1</div><h4>Search Any Product</h4><p>Enter a product name. AffordIQ scans Amazon, Flipkart, Meesho and more in real time.</p></div>
      <div class="step"><div class="step-num">2</div><h4>Enter Your Finances</h4><p>Provide income, expenses and loan history. Our ML model predicts eligibility instantly.</p></div>
      <div class="step"><div class="step-num">3</div><h4>Get AI Analysis</h4><p>Receive your affordability score, EMI breakdown, alternatives, and a 30-day price forecast.</p></div>
      <div class="step"><div class="step-num">4</div><h4>Buy Now Score</h4><p>A single 0–100 score tells you whether to buy today or wait — with reasons and next steps.</p></div>
    </div>
  </div>
</section>

<!-- PRODUCT SEARCH -->
<section class="search-section" id="search">
  <div class="section-inner">
    <span class="section-tag" style="background:rgba(255,255,255,0.1);color:white">Product Search</span>
    <h2 class="section-title">Find the Best Price Across All Platforms</h2>
    <p class="section-sub">Real-time comparison across Amazon, Flipkart, Meesho, and more.</p>
    <div class="search-box">
      <span>🔍</span>
      <input type="text" id="searchInput" placeholder="e.g. HP Victus Gaming Laptop 16GB" value="HP Victus Gaming Laptop" onkeydown="if(event.key==='Enter')runSearch()"/>
      <button class="btn btn-primary" onclick="runSearch()">Search</button>
    </div>
    <div class="product-results" id="productResults">
      <div class="product-card">
        <div class="platform">🛒 Amazon</div>
        <div class="price">₹78,999</div>
        <div class="rating"><span class="stars">★★★★☆</span> 4.2 (2.1K reviews)</div>
        <div style="margin-top:14px;display:flex;gap:8px">
          <button class="btn btn-outline btn-sm" style="background:rgba(255,255,255,0.08);border-color:rgba(255,255,255,0.2);color:white;font-size:12px;" onclick="showToast('Opening Amazon...')">View Product ↗</button>
          <button class="btn btn-sm" style="background:rgba(108,71,255,0.3);color:white;border:none;font-size:12px;" onclick="prefillEMI(78999)">Calc EMI</button>
        </div>
      </div>
      <div class="product-card best">
        <div class="best-tag">✨ Best Price</div>
        <div class="platform">🔵 Flipkart</div>
        <div class="price">₹76,499</div>
        <div class="rating"><span class="stars">★★★★★</span> 4.5 (3.8K reviews)</div>
        <div style="margin-top:14px;display:flex;gap:8px">
          <button class="btn btn-outline btn-sm" style="background:rgba(255,255,255,0.08);border-color:rgba(255,255,255,0.2);color:white;font-size:12px;" onclick="showToast('Opening Flipkart...')">View Product ↗</button>
          <button class="btn btn-sm" style="background:rgba(0,196,167,0.4);color:white;border:none;font-size:12px;" onclick="prefillEMI(76499)">Calc EMI</button>
        </div>
      </div>
      <div class="product-card">
        <div class="platform">🟠 Meesho</div>
        <div class="price">₹79,200</div>
        <div class="rating"><span class="stars">★★★☆☆</span> 3.9 (842 reviews)</div>
        <div style="margin-top:14px;display:flex;gap:8px">
          <button class="btn btn-outline btn-sm" style="background:rgba(255,255,255,0.08);border-color:rgba(255,255,255,0.2);color:white;font-size:12px;" onclick="showToast('Opening Meesho...')">View Product ↗</button>
          <button class="btn btn-sm" style="background:rgba(108,71,255,0.3);color:white;border:none;font-size:12px;" onclick="prefillEMI(79200)">Calc EMI</button>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- EMI + LOAN -->
<section id="calculator" style="background:white;">
  <div class="section-inner">
    <span class="section-tag">Financial Tools</span>
    <h2 class="section-title">EMI Calculator & Loan Eligibility</h2>
    <p class="section-sub">Know your monthly commitment and loan chances before applying.</p>
    <div class="calculator-wrap">
      <!-- EMI -->
      <div class="calc-card">
        <h3><div class="calc-icon" style="background:#ede9fe">💰</div> EMI Calculator</h3>
        <div class="form-group">
          <label>Product Price (₹)</label>
          <input type="number" id="emiPrice" value="76499" oninput="calcEMI()">
        </div>
        <div class="form-group">
          <label>Down Payment (₹)</label>
          <input type="number" id="emiDown" value="10000" oninput="calcEMI()">
        </div>
        <div class="form-group">
          <label>Loan Duration</label>
          <select id="emiTenure" onchange="calcEMI()">
            <option value="6">6 Months</option>
            <option value="12" selected>12 Months</option>
            <option value="24">24 Months</option>
            <option value="36">36 Months</option>
          </select>
        </div>
        <div class="form-group">
          <label>Annual Interest Rate (%)</label>
          <input type="number" id="emiRate" value="8.5" step="0.1" oninput="calcEMI()">
        </div>
        <div class="result-box" id="emiResult">
          <div class="result-row"><label>Loan Amount</label><strong id="rLoan">—</strong></div>
          <div class="result-row"><label>Monthly EMI</label><strong id="rEMI">—</strong></div>
          <div class="result-row"><label>Total Interest</label><strong id="rInt">—</strong></div>
          <div class="result-row total"><label>Total Payable</label><strong id="rTotal">—</strong></div>
        </div>
      </div>
      <!-- LOAN -->
      <div class="calc-card">
        <h3><div class="calc-icon" style="background:#d1fae5">🏦</div> Loan Eligibility</h3>
        <div class="loan-form">
          <div class="form-group">
            <label>Age</label>
            <input type="number" id="lAge" value="28" min="21" max="65">
          </div>
          <div class="form-group">
            <label>Gender</label>
            <select id="lGender"><option>Male</option><option>Female</option><option>Other</option></select>
          </div>
          <div class="form-group">
            <label>Employment</label>
            <select id="lEmploy"><option>Salaried</option><option>Self-Employed</option><option>Business</option></select>
          </div>
          <div class="form-group">
            <label>Monthly Income (₹)</label>
            <input type="number" id="lIncome" value="65000">
          </div>
          <div class="form-group">
            <label>Existing Loans</label>
            <select id="lLoans"><option>None</option><option>1</option><option>2+</option></select>
          </div>
          <div class="form-group">
            <label>Dependents</label>
            <select id="lDep"><option>0</option><option>1</option><option>2</option><option>3+</option></select>
          </div>
          <div class="form-group span-2">
            <label>Credit History</label>
            <select id="lCredit"><option>Excellent (750+)</option><option>Good (650–749)</option><option>Fair (550–649)</option><option>Poor (&lt;550)</option></select>
          </div>
          <div class="span-2">
            <button class="btn btn-primary" style="width:100%;justify-content:center" onclick="checkLoan()">Predict Eligibility ↗</button>
          </div>
        </div>
        <div id="loanResult" style="display:none">
          <div class="eligibility-result">
            <div class="big-pct" id="loanPct">87%</div>
            <div class="probability-bar"><div class="probability-fill" id="probFill" style="width:87%"></div></div>
            <div class="status-text" id="loanStatus"></div>
            <div style="margin-top:16px" id="loanBadge"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- AFFORDABILITY + ALTERNATIVES -->
<section class="afford-section" id="affordability">
  <div class="section-inner">
    <span class="section-tag">Affordability Engine</span>
    <h2 class="section-title">Know Your Real Financial Position</h2>
    <p class="section-sub">AI-generated affordability score based on your income, debts, and spending pattern.</p>
    <div class="afford-grid">
      <div>
        <div class="afford-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
            <h3 style="font-size:18px;font-weight:700;color:var(--primary)">Affordability Analysis</h3>
            <span class="badge badge-success">Safe Purchase</span>
          </div>
          <div class="score-display">
            <div class="score-number" id="affordScore">88</div>
            <div class="score-label">/ 100 — Safe Purchase Zone (71–100)</div>
          </div>
          <div class="risk-bars">
            <div class="risk-bar-item">
              <label>Income Stability <span>₹65,000/mo</span></label>
              <div class="bar-track"><div class="bar-fill bar-green" style="width:82%"></div></div>
            </div>
            <div class="risk-bar-item">
              <label>EMI Burden <span>11% of income</span></label>
              <div class="bar-track"><div class="bar-fill bar-blue" style="width:40%"></div></div>
            </div>
            <div class="risk-bar-item">
              <label>Debt-to-Income Ratio <span>0.23</span></label>
              <div class="bar-track"><div class="bar-fill bar-amber" style="width:28%"></div></div>
            </div>
            <div class="risk-bar-item">
              <label>Credit Score Impact <span>Low</span></label>
              <div class="bar-track"><div class="bar-fill bar-green" style="width:88%"></div></div>
            </div>
          </div>
          <div style="margin-top:20px;padding:14px;background:var(--light);border-radius:10px;font-size:13px;color:var(--muted);line-height:1.6">
            ✅ Your income comfortably covers this EMI. Financial risk is low. Loan approval is highly probable.
          </div>
        </div>
      </div>
      <div>
        <h3 style="font-size:18px;font-weight:700;color:var(--primary);margin-bottom:8px">Alternative Recommendations</h3>
        <p style="font-size:14px;color:var(--muted);margin-bottom:20px">Better value options if you'd like to save more:</p>
        <div class="alternatives">
          <div class="alt-item" onclick="showToast('Opening product details...')">
            <div class="alt-item-left"><h4>HP Victus 15 (Base Variant)</h4><span>8GB RAM · Ryzen 5 · 512GB SSD</span></div>
            <div style="text-align:right"><div class="alt-price">₹68,000</div><div class="alt-save">Save ₹8,499</div></div>
          </div>
          <div class="alt-item" onclick="showToast('Opening product details...')">
            <div class="alt-item-left"><h4>Lenovo LOQ 15</h4><span>8GB RAM · i5-12th · 512GB SSD</span></div>
            <div style="text-align:right"><div class="alt-price">₹62,000</div><div class="alt-save">Save ₹14,499</div></div>
          </div>
          <div class="alt-item" onclick="showToast('Opening product details...')">
            <div class="alt-item-left"><h4>ASUS TUF Gaming F15</h4><span>8GB RAM · i5-12500H · 512GB</span></div>
            <div style="text-align:right"><div class="alt-price">₹59,000</div><div class="alt-save">Save ₹17,499</div></div>
          </div>
          <div class="alt-item" onclick="showToast('Opening product details...')">
            <div class="alt-item-left"><h4>Acer Nitro 5</h4><span>8GB RAM · Ryzen 5 · 512GB SSD</span></div>
            <div style="text-align:right"><div class="alt-price">₹55,990</div><div class="alt-save">Save ₹20,509</div></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- PRICE FORECAST -->
<section class="forecast-section" id="forecast">
  <div class="section-inner">
    <span class="section-tag">Price Forecasting</span>
    <h2 class="section-title">Should You Buy Now or Wait?</h2>
    <p class="section-sub">ML models (Prophet, LSTM, ARIMA) forecast future prices so you pick the right moment.</p>
    <div class="forecast-card">
      <div class="forecast-header">
        <div>
          <h3 style="font-size:18px;font-weight:700;color:var(--primary)">HP Victus Gaming Laptop — Price Trend</h3>
          <p style="font-size:13px;color:var(--muted);margin-top:4px">Current: ₹76,499 · Model: Prophet + LSTM Ensemble</p>
        </div>
        <div class="forecast-pills">
          <button class="forecast-pill active" onclick="switchForecast(this,'7')">7 Days</button>
          <button class="forecast-pill" onclick="switchForecast(this,'15')">15 Days</button>
          <button class="forecast-pill" onclick="switchForecast(this,'30')">30 Days</button>
        </div>
      </div>
      <div class="chart-area">
        <canvas id="forecastChart"></canvas>
      </div>
      <div class="forecast-summary" id="forecastSummary">
        <div class="forecast-stat"><label>Current Price</label><strong>₹76,499</strong><span style="color:var(--muted)">Today</span></div>
        <div class="forecast-stat"><label>Forecast Price</label><strong id="fPrice">₹75,100</strong><span style="color:var(--success)" id="fSave">Save ₹1,399</span></div>
        <div class="forecast-stat"><label>Recommendation</label><strong style="font-size:15px" id="fRec">Wait</strong><span style="color:var(--warning)" id="fWhy">Price dropping</span></div>
      </div>
    </div>
  </div>
</section>

<!-- BUY NOW SCORE -->
<section class="buynow-section">
  <div class="section-inner">
    <div class="buynow-inner">
      <div>
        <span class="section-tag">Buy Now Score™</span>
        <h2 class="section-title">One Score. Every Factor.</h2>
        <p class="section-sub" style="margin-bottom:32px">AffordIQ's core innovation: a single intelligent score that weighs price trends, loan probability, EMI burden, and affordability.</p>
        <div class="buynow-factors">
          <div class="factor-row"><div class="factor-icon" style="background:#ede9fe">💹</div><div><h4>Current Market Price vs Historical Average</h4><p>Price is 6% below the 90-day average — below typical range</p></div></div>
          <div class="factor-row"><div class="factor-icon" style="background:#d1fae5">🏦</div><div><h4>Loan Approval Probability</h4><p>87% chance of approval based on your financial profile</p></div></div>
          <div class="factor-row"><div class="factor-icon" style="background:#dbeafe">📅</div><div><h4>EMI Affordability Index</h4><p>EMI is just 11% of income — within safe 30% threshold</p></div></div>
          <div class="factor-row"><div class="factor-icon" style="background:#fef3c7">📉</div><div><h4>Future Price Trend</h4><p>Minor drop expected in 30 days — marginal savings</p></div></div>
        </div>
      </div>
      <div class="buynow-card">
        <div class="buynow-big">92<span class="buynow-out-of">/100</span></div>
        <div class="buynow-label">Buy Now Score</div>
        <div class="buynow-rec">✦ Strongly Recommended</div>
        <ul class="buynow-reasons">
          <li><div class="dot"></div>Price currently below 90-day average</li>
          <li><div class="dot"></div>Loan approval highly probable (87%)</li>
          <li><div class="dot"></div>EMI is affordable (11% of income)</li>
          <li><div class="dot"></div>Low financial risk overall</li>
          <li><div class="dot"></div>Waiting savings are marginal (₹2,699)</li>
        </ul>
        <button class="btn btn-primary" style="margin-top:24px;width:100%;justify-content:center;background:var(--accent2);color:var(--primary);font-size:15px" onclick="openModal('register')">Apply for Loan Now →</button>
      </div>
    </div>
  </div>
</section>

<!-- DOCUMENT UPLOAD -->
<section class="upload-section" id="upload">
  <div class="section-inner">
    <span class="section-tag">Document Submission</span>
    <h2 class="section-title">Upload Your Documents</h2>
    <p class="section-sub">Once eligible, securely upload your verification documents. All files are encrypted and stored safely.</p>
    <div class="upload-grid">
      <div class="upload-item" id="uAadhaar" onclick="markUploaded('uAadhaar','Aadhaar Card')">
        <div class="upload-icon">🪪</div>
        <h4>Aadhaar Card</h4>
        <p>PDF or JPG · Max 5MB</p>
      </div>
      <div class="upload-item" id="uPAN" onclick="markUploaded('uPAN','PAN Card')">
        <div class="upload-icon">💳</div>
        <h4>PAN Card</h4>
        <p>PDF or JPG · Max 5MB</p>
      </div>
      <div class="upload-item" id="uSalary" onclick="markUploaded('uSalary','Salary Slip')">
        <div class="upload-icon">📄</div>
        <h4>Salary Slip</h4>
        <p>Last 3 months · PDF</p>
      </div>
      <div class="upload-item" id="uBank" onclick="markUploaded('uBank','Bank Statement')">
        <div class="upload-icon">🏦</div>
        <h4>Bank Statement</h4>
        <p>Last 6 months · PDF</p>
      </div>
    </div>
  </div>
</section>

<!-- MANAGER DASHBOARD -->
<section class="manager-section" id="manager">
  <div class="section-inner">
    <span class="section-tag">Bank Manager Portal</span>
    <h2 class="section-title">Application Review Dashboard</h2>
    <p class="section-sub">Bank managers can review AI predictions, documents, and take decisions on loan applications.</p>
    <div class="manager-dash">
      <div class="dash-layout">
        <div class="dash-sidebar">
          <div style="color:white;font-weight:700;font-size:14px;margin-bottom:16px;padding:0 8px;font-family:'Space Grotesk',sans-serif">Manager Portal</div>
          <div class="dash-nav-item active">📋 Applications</div>
          <div class="dash-nav-item">📁 Documents</div>
          <div class="dash-nav-item">🤖 AI Reports</div>
          <div class="dash-nav-item">📊 Analytics</div>
          <div class="dash-nav-item">⚙️ Settings</div>
        </div>
        <div class="dash-main">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;flex-wrap:wrap;gap:12px">
            <div>
              <h3 style="font-size:16px;font-weight:700;color:var(--primary)">Loan Applications</h3>
              <p style="font-size:13px;color:var(--muted)">5 pending · 2 approved · 1 rejected</p>
            </div>
            <div style="display:flex;gap:8px">
              <button class="btn btn-outline btn-sm">Filter</button>
              <button class="btn btn-primary btn-sm">Export</button>
            </div>
          </div>
          <div style="overflow-x:auto">
            <table class="apps-table">
              <thead>
                <tr>
                  <th>Applicant</th>
                  <th>Product</th>
                  <th>Loan Amt</th>
                  <th>EMI</th>
                  <th>AI Score</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Priya Sharma</strong><br><span style="font-size:12px;color:var(--muted)">Age 28 · Salaried</span></td>
                  <td>HP Victus Laptop</td>
                  <td>₹66,499</td>
                  <td>₹6,200/mo</td>
                  <td><span style="color:var(--success);font-weight:700">91%</span></td>
                  <td><span class="badge badge-warning">Pending</span></td>
                  <td><div class="action-btns"><button class="btn btn-success btn-sm" onclick="approveApp(this)">✓ Approve</button><button class="btn btn-sm" style="background:#fee2e2;color:#991b1b;border:none" onclick="rejectApp(this)">✗ Reject</button></div></td>
                </tr>
                <tr>
                  <td><strong>Rahul Nair</strong><br><span style="font-size:12px;color:var(--muted)">Age 34 · Business</span></td>
                  <td>Samsung Galaxy S24</td>
                  <td>₹45,000</td>
                  <td>₹4,100/mo</td>
                  <td><span style="color:var(--success);font-weight:700">87%</span></td>
                  <td><span class="badge badge-success">Approved</span></td>
                  <td><div class="action-btns"><button class="btn btn-outline btn-sm" onclick="showToast('Documents viewed')">📄 Docs</button></div></td>
                </tr>
                <tr>
                  <td><strong>Anjali Verma</strong><br><span style="font-size:12px;color:var(--muted)">Age 25 · Salaried</span></td>
                  <td>Sony Bravia 55" TV</td>
                  <td>₹55,000</td>
                  <td>₹5,100/mo</td>
                  <td><span style="color:var(--warning);font-weight:700">62%</span></td>
                  <td><span class="badge badge-warning">Pending</span></td>
                  <td><div class="action-btns"><button class="btn btn-success btn-sm" onclick="approveApp(this)">✓ Approve</button><button class="btn btn-sm" style="background:#fee2e2;color:#991b1b;border:none" onclick="showToast('Requesting more documents...')">📎 Request Docs</button></div></td>
                </tr>
                <tr>
                  <td><strong>Vikram Joshi</strong><br><span style="font-size:12px;color:var(--muted)">Age 22 · Self-Employed</span></td>
                  <td>MacBook Air M2</td>
                  <td>₹95,000</td>
                  <td>₹9,200/mo</td>
                  <td><span style="color:var(--danger);font-weight:700">38%</span></td>
                  <td><span class="badge badge-danger">Rejected</span></td>
                  <td><div class="action-btns"><button class="btn btn-outline btn-sm" onclick="showToast('Viewing AI report...')">🤖 AI Report</button></div></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- FEATURES DEEP DIVE -->
<section class="features-bg" id="features">
  <div class="section-inner">
    <span class="section-tag">AI Modules</span>
    <h2 class="section-title">Six AI Engines. One Platform.</h2>
    <p class="section-sub">Each module is powered by a different class of machine learning model, tuned for its task.</p>
    <div class="tabs-wrap">
      <div class="tab-nav">
        <button class="tab-btn active" onclick="switchTab(this,'t1')">Loan Prediction</button>
        <button class="tab-btn" onclick="switchTab(this,'t2')">Price Forecast</button>
        <button class="tab-btn" onclick="switchTab(this,'t3')">Affordability Score</button>
        <button class="tab-btn" onclick="switchTab(this,'t4')">Recommendation</button>
        <button class="tab-btn" onclick="switchTab(this,'t5')">Buy Now Score</button>
      </div>
      <div class="tab-panel active" id="t1">
        <div class="tab-content">
          <h3>Loan Eligibility Prediction</h3>
          <p>Random Forest and XGBoost classifiers trained on historical lending data predict your loan approval probability with up to 91% accuracy.</p>
          <ul class="feature-list">
            <li>7 input features including income, credit score, employment type</li>
            <li>Outputs binary eligibility + probability score</li>
            <li>Explainable AI — shows which factors impacted the decision</li>
            <li>Supports all employment types: salaried, business, self-employed</li>
          </ul>
        </div>
        <div class="tab-visual">
          <div style="font-size:13px;font-weight:700;color:var(--primary);margin-bottom:8px">Model: Random Forest + XGBoost</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
            <div style="background:white;border-radius:10px;padding:14px;border:1px solid var(--border)"><div style="font-size:11px;color:var(--muted)">Accuracy</div><div style="font-size:24px;font-weight:800;color:var(--accent);font-family:'Space Grotesk',sans-serif">91.2%</div></div>
            <div style="background:white;border-radius:10px;padding:14px;border:1px solid var(--border)"><div style="font-size:11px;color:var(--muted)">AUC-ROC</div><div style="font-size:24px;font-weight:800;color:var(--accent2);font-family:'Space Grotesk',sans-serif">0.94</div></div>
          </div>
          <div style="background:white;border-radius:10px;padding:16px;border:1px solid var(--border);flex:1">
            <div style="font-size:12px;color:var(--muted);margin-bottom:10px;font-weight:600">Feature Importance</div>
            <div style="display:flex;flex-direction:column;gap:8px">
              <div><div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:3px"><span>Credit History</span><span style="color:var(--muted)">34%</span></div><div style="height:6px;background:#e5e7eb;border-radius:100px;overflow:hidden"><div style="width:34%;height:100%;background:var(--accent);border-radius:100px"></div></div></div>
              <div><div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:3px"><span>Monthly Income</span><span style="color:var(--muted)">28%</span></div><div style="height:6px;background:#e5e7eb;border-radius:100px;overflow:hidden"><div style="width:28%;height:100%;background:var(--accent2);border-radius:100px"></div></div></div>
              <div><div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:3px"><span>Existing Loans</span><span style="color:var(--muted)">18%</span></div><div style="height:6px;background:#e5e7eb;border-radius:100px;overflow:hidden"><div style="width:18%;height:100%;background:var(--warning);border-radius:100px"></div></div></div>
              <div><div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:3px"><span>Employment Type</span><span style="color:var(--muted)">12%</span></div><div style="height:6px;background:#e5e7eb;border-radius:100px;overflow:hidden"><div style="width:12%;height:100%;background:var(--info);border-radius:100px"></div></div></div>
            </div>
          </div>
        </div>
      </div>
      <div class="tab-panel" id="t2">
        <div class="tab-content">
          <h3>Price Forecasting Engine</h3>
          <p>An ensemble of Prophet, LSTM, and ARIMA models predicts product prices 7, 15, and 30 days into the future using historical price time series.</p>
          <ul class="feature-list">
            <li>Prophet handles seasonality and holiday effects</li>
            <li>LSTM captures long-term nonlinear price patterns</li>
            <li>ARIMA provides statistically robust short-term predictions</li>
            <li>Ensemble voting reduces individual model error</li>
          </ul>
        </div>
        <div class="tab-visual">
          <div style="font-size:13px;font-weight:700;color:var(--primary);margin-bottom:4px">Ensemble: Prophet + LSTM + ARIMA</div>
          <div style="font-size:12px;color:var(--muted);margin-bottom:12px">Mean Absolute Error: ±₹820</div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">
            <div style="background:white;border-radius:10px;padding:12px;border:1px solid var(--border);text-align:center"><div style="font-size:11px;color:var(--muted)">7 Day</div><div style="font-size:18px;font-weight:700;color:var(--primary);font-family:'Space Grotesk',sans-serif">₹75,100</div><div style="font-size:11px;color:var(--success)">−₹1,399</div></div>
            <div style="background:white;border-radius:10px;padding:12px;border:1px solid var(--border);text-align:center"><div style="font-size:11px;color:var(--muted)">15 Day</div><div style="font-size:18px;font-weight:700;color:var(--primary);font-family:'Space Grotesk',sans-serif">₹74,200</div><div style="font-size:11px;color:var(--success)">−₹2,299</div></div>
            <div style="background:white;border-radius:10px;padding:12px;border:1px solid var(--border);text-align:center"><div style="font-size:11px;color:var(--muted)">30 Day</div><div style="font-size:18px;font-weight:700;color:var(--primary);font-family:'Space Grotesk',sans-serif">₹73,800</div><div style="font-size:11px;color:var(--success)">−₹2,699</div></div>
          </div>
        </div>
      </div>
      <div class="tab-panel" id="t3">
        <div class="tab-content">
          <h3>Affordability Scoring Engine</h3>
          <p>A classification model scores your ability to sustain an EMI payment without financial distress, factoring in your complete financial profile.</p>
          <ul class="feature-list">
            <li>0–40: High Risk — purchase not recommended</li>
            <li>41–70: Moderate Risk — consider alternatives</li>
            <li>71–100: Safe Purchase — financially healthy</li>
            <li>Real-time updates as you adjust income or loan terms</li>
          </ul>
        </div>
        <div class="tab-visual">
          <div style="font-size:13px;font-weight:700;color:var(--primary);margin-bottom:12px">Risk Category Distribution</div>
          <div style="display:flex;flex-direction:column;gap:10px;flex:1">
            <div style="background:white;border-radius:10px;padding:14px;border:1px solid var(--border);display:flex;align-items:center;justify-content:space-between"><div style="font-size:13px;font-weight:600;color:var(--success)">✅ Safe (71–100)</div><div style="font-size:18px;font-weight:800;color:var(--primary)">58%</div></div>
            <div style="background:white;border-radius:10px;padding:14px;border:1px solid var(--border);display:flex;align-items:center;justify-content:space-between"><div style="font-size:13px;font-weight:600;color:var(--warning)">⚠️ Moderate (41–70)</div><div style="font-size:18px;font-weight:800;color:var(--primary)">31%</div></div>
            <div style="background:white;border-radius:10px;padding:14px;border:1px solid var(--border);display:flex;align-items:center;justify-content:space-between"><div style="font-size:13px;font-weight:600;color:var(--danger)">🚫 High Risk (0–40)</div><div style="font-size:18px;font-weight:800;color:var(--primary)">11%</div></div>
          </div>
        </div>
      </div>
      <div class="tab-panel" id="t4">
        <div class="tab-content">
          <h3>Alternative Product Recommendations</h3>
          <p>Content-based filtering and similarity matching suggest products with the best value relative to your budget and requirements.</p>
          <ul class="feature-list">
            <li>Matches products by specs, category, and price range</li>
            <li>Cosine similarity on product feature vectors</li>
            <li>Ranks by affordability-adjusted value score</li>
            <li>Real-time price data from multiple platforms</li>
          </ul>
        </div>
        <div class="tab-visual">
          <div style="font-size:13px;font-weight:700;color:var(--primary);margin-bottom:12px">Similarity Matching</div>
          <div style="background:white;border-radius:10px;padding:14px;border:2px solid var(--accent);margin-bottom:10px"><div style="font-size:11px;color:var(--accent);font-weight:700;margin-bottom:4px">SEARCHED</div><div style="font-size:14px;font-weight:600">HP Victus Gaming</div><div style="font-size:13px;color:var(--muted)">₹76,499 · Score: 100%</div></div>
          <div style="display:flex;flex-direction:column;gap:8px">
            <div style="background:white;border-radius:10px;padding:12px;border:1px solid var(--border);display:flex;justify-content:space-between"><div><div style="font-size:13px;font-weight:600">Lenovo LOQ 15</div><div style="font-size:11px;color:var(--muted)">Match: 94%</div></div><div style="text-align:right"><div style="font-size:14px;font-weight:700;color:var(--primary)">₹62,000</div><div style="font-size:11px;color:var(--success)">Save ₹14,499</div></div></div>
            <div style="background:white;border-radius:10px;padding:12px;border:1px solid var(--border);display:flex;justify-content:space-between"><div><div style="font-size:13px;font-weight:600">ASUS TUF F15</div><div style="font-size:11px;color:var(--muted)">Match: 89%</div></div><div style="text-align:right"><div style="font-size:14px;font-weight:700;color:var(--primary)">₹59,000</div><div style="font-size:11px;color:var(--success)">Save ₹17,499</div></div></div>
          </div>
        </div>
      </div>
      <div class="tab-panel" id="t5">
        <div class="tab-content">
          <h3>Buy Now Score™ Engine</h3>
          <p>AffordIQ's flagship innovation: a weighted composite score that synthesizes market price, loan probability, EMI burden, price trend, and affordability into one decisive number.</p>
          <ul class="feature-list">
            <li>Market Price Weight: 25% — below avg = higher score</li>
            <li>Loan Probability: 30% — higher approval = higher score</li>
            <li>EMI Burden: 20% — lower % of income = higher score</li>
            <li>Price Trend: 15% — falling = slightly lower score (wait)</li>
            <li>Affordability Score: 10% — safe zone = higher score</li>
          </ul>
        </div>
        <div class="tab-visual">
          <div style="font-size:13px;font-weight:700;color:var(--primary);margin-bottom:12px">Score Composition</div>
          <div style="display:flex;flex-direction:column;gap:8px;flex:1">
            <div><div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:3px"><span>Loan Probability (30%)</span><span style="color:var(--muted)">+26 pts</span></div><div style="height:8px;background:#e5e7eb;border-radius:100px;overflow:hidden"><div style="width:86%;height:100%;background:var(--accent);border-radius:100px"></div></div></div>
            <div><div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:3px"><span>Market Price (25%)</span><span style="color:var(--muted)">+22 pts</span></div><div style="height:8px;background:#e5e7eb;border-radius:100px;overflow:hidden"><div style="width:88%;height:100%;background:var(--accent2);border-radius:100px"></div></div></div>
            <div><div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:3px"><span>EMI Burden (20%)</span><span style="color:var(--muted)">+19 pts</span></div><div style="height:8px;background:#e5e7eb;border-radius:100px;overflow:hidden"><div style="width:94%;height:100%;background:var(--success);border-radius:100px"></div></div></div>
            <div><div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:3px"><span>Price Trend (15%)</span><span style="color:var(--muted)">+11 pts</span></div><div style="height:8px;background:#e5e7eb;border-radius:100px;overflow:hidden"><div style="width:73%;height:100%;background:var(--warning);border-radius:100px"></div></div></div>
            <div><div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:3px"><span>Affordability (10%)</span><span style="color:var(--muted)">+9 pts</span></div><div style="height:8px;background:#e5e7eb;border-radius:100px;overflow:hidden"><div style="width:90%;height:100%;background:var(--info);border-radius:100px"></div></div></div>
            <div style="background:white;border-radius:10px;padding:14px;border:2px solid var(--accent);margin-top:4px;display:flex;justify-content:space-between;align-items:center"><div style="font-size:14px;font-weight:700;color:var(--primary)">Buy Now Score™</div><div style="font-size:28px;font-weight:900;color:var(--accent);font-family:'Space Grotesk',sans-serif">92</div></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- FOOTER -->
<footer>
  <div class="footer-inner">
    <div class="footer-grid">
      <div class="footer-brand">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
          <div class="nav-logo">AI</div>
          <span style="font-size:22px;font-weight:700;color:white;font-family:'Space Grotesk',sans-serif">AffordIQ</span>
        </div>
        <p>AI-Powered Purchase Decision & Loan Intelligence Platform. Helping consumers buy smarter with data-driven insights.</p>
      </div>
      <div class="footer-col">
        <h4>Platform</h4>
        <ul>
          <li><a href="#">Product Search</a></li>
          <li><a href="#">EMI Calculator</a></li>
          <li><a href="#">Loan Prediction</a></li>
          <li><a href="#">Price Forecast</a></li>
          <li><a href="#">Buy Now Score</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Technology</h4>
        <ul>
          <li><a href="#">Random Forest</a></li>
          <li><a href="#">XGBoost</a></li>
          <li><a href="#">Prophet / LSTM</a></li>
          <li><a href="#">Flask API</a></li>
          <li><a href="#">MySQL</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Coming Soon</h4>
        <ul>
          <li><a href="#">OCR Verification</a></li>
          <li><a href="#">Fraud Detection</a></li>
          <li><a href="#">Voice Assistant</a></li>
          <li><a href="#">Mobile App</a></li>
          <li><a href="#">UPI Payments</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <div>© 2025 AffordIQ. All rights reserved.</div>
      <div style="display:flex;gap:20px"><a href="#" style="color:rgba(255,255,255,0.4);text-decoration:none">Privacy</a><a href="#" style="color:rgba(255,255,255,0.4);text-decoration:none">Terms</a><a href="#" style="color:rgba(255,255,255,0.4);text-decoration:none">Contact</a></div>
    </div>
  </div>
</footer>

<!-- AUTH MODAL -->
<div class="modal-overlay" id="authModal">
  <div class="modal">
    <button class="modal-close" onclick="closeModal()">×</button>
    <h2 id="modalTitle">Welcome to AffordIQ</h2>
    <div class="tab-auth">
      <button class="active" id="loginTab" onclick="toggleAuth('login')">Login</button>
      <button id="registerTab" onclick="toggleAuth('register')">Register</button>
    </div>
    <div id="loginForm">
      <div class="form-group"><label>Email Address</label><input type="text" placeholder="you@example.com"></div>
      <div class="form-group"><label>Password</label><input type="password" placeholder="••••••••"></div>
      <button class="btn btn-primary" style="width:100%;justify-content:center;margin-top:8px" onclick="closeModal();showToast('Welcome back! Logged in successfully.')">Login to AffordIQ</button>
    </div>
    <div id="registerForm" style="display:none">
      <div class="form-group"><label>Full Name</label><input type="text" placeholder="Your Name"></div>
      <div class="form-group"><label>Email Address</label><input type="text" placeholder="you@example.com"></div>
      <div class="form-group"><label>Mobile Number</label><input type="text" placeholder="+91 9999999999"></div>
      <div class="form-group"><label>Password</label><input type="password" placeholder="Create a password"></div>
      <button class="btn btn-primary" style="width:100%;justify-content:center;margin-top:8px" onclick="closeModal();showToast('Account created! Welcome to AffordIQ 🎉')">Create Free Account</button>
    </div>
  </div>
</div>

<!-- TOAST -->
<div class="toast" id="toast"></div>

<script src="https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js"></script>
<script>
// EMI Calculator
function calcEMI() {
  const price = parseFloat(document.getElementById('emiPrice').value) || 0;
  const down = parseFloat(document.getElementById('emiDown').value) || 0;
  const n = parseInt(document.getElementById('emiTenure').value);
  const r = (parseFloat(document.getElementById('emiRate').value) || 0) / 100 / 12;
  const loan = price - down;
  let emi;
  if (r === 0) emi = loan / n;
  else emi = loan * r * Math.pow(1+r,n) / (Math.pow(1+r,n)-1);
  const total = emi * n;
  const interest = total - loan;
  const fmt = v => '₹' + Math.round(v).toLocaleString('en-IN');
  document.getElementById('rLoan').textContent = fmt(loan);
  document.getElementById('rEMI').textContent = fmt(emi) + '/mo';
  document.getElementById('rInt').textContent = fmt(interest);
  document.getElementById('rTotal').textContent = fmt(total);
}
calcEMI();

function prefillEMI(price) {
  document.getElementById('emiPrice').value = price;
  calcEMI();
  document.querySelector('#calculator').scrollIntoView({behavior:'smooth'});
  showToast('Price loaded into EMI calculator!');
}

// Loan Checker
function checkLoan() {
  const income = parseFloat(document.getElementById('lIncome').value) || 40000;
  const age = parseInt(document.getElementById('lAge').value) || 25;
  const credit = document.getElementById('lCredit').value;
  const loans = document.getElementById('lLoans').value;
  let prob = 60;
  if (income > 60000) prob += 20;
  else if (income > 40000) prob += 10;
  if (credit === 'Excellent (750+)') prob += 20;
  else if (credit === 'Good (650–749)') prob += 10;
  else if (credit === 'Poor (<550)') prob -= 20;
  if (loans === 'None') prob += 10;
  else if (loans === '2+') prob -= 15;
  if (age < 23 || age > 58) prob -= 10;
  prob = Math.min(98, Math.max(10, prob));
  document.getElementById('loanResult').style.display = 'block';
  document.getElementById('loanPct').textContent = prob + '%';
  document.getElementById('probFill').style.width = prob + '%';
  const eligible = prob >= 60;
  document.getElementById('loanStatus').textContent = eligible ? 'Likely Eligible ✓' : 'Likely Not Eligible';
  document.getElementById('loanStatus').style.color = eligible ? 'var(--success)' : 'var(--danger)';
  document.getElementById('loanBadge').innerHTML = eligible
    ? '<span class="badge badge-success">✓ Proceed with Application</span>'
    : '<span class="badge badge-danger">✗ Improve credit score first</span>';
  showToast('Eligibility prediction complete!');
}

// Product Search
function runSearch() {
  showToast('Searching Amazon, Flipkart, Meesho...');
  setTimeout(() => showToast('Found 3 results! Showing best prices.'), 1500);
}

// Tabs
function switchTab(btn, id) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById(id).classList.add('active');
}

// Forecast Chart
let forecastChartInst = null;
const forecastData = {
  '7': { labels: ['Day 1','Day 2','Day 3','Day 4','Day 5','Day 6','Day 7'], hist: [76499,76200,76350,76100,75800,75500,75100], price:'₹75,100', save:'Save ₹1,399', rec:'Wait', why:'Price dropping' },
  '15': { labels: ['Now','Day 3','Day 5','Day 7','Day 9','Day 12','Day 15'], hist: [76499,76200,75900,75500,75000,74500,74200], price:'₹74,200', save:'Save ₹2,299', rec:'Wait', why:'Steady decline' },
  '30': { labels: ['Now','Week 1','Week 2','Week 3','Week 4'], hist: [76499,75800,74900,74200,73800], price:'₹73,800', save:'Save ₹2,699', rec:'Wait', why:'Best savings at 30d' }
};
function switchForecast(btn, days) {
  document.querySelectorAll('.forecast-pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  const d = forecastData[days];
  document.getElementById('fPrice').textContent = d.price;
  document.getElementById('fSave').textContent = d.save;
  document.getElementById('fRec').textContent = d.rec;
  document.getElementById('fWhy').textContent = d.why;
  if (forecastChartInst) {
    forecastChartInst.data.labels = d.labels;
    forecastChartInst.data.datasets[0].data = d.hist;
    forecastChartInst.update();
  }
}
function initForecastChart() {
  const ctx = document.getElementById('forecastChart').getContext('2d');
  const d = forecastData['7'];
  forecastChartInst = new Chart(ctx, {
    type: 'line',
    data: {
      labels: d.labels,
      datasets: [{
        label: 'Price (₹)', data: d.hist,
        borderColor: '#6c47ff', backgroundColor: 'rgba(108,71,255,0.08)',
        borderWidth: 2.5, fill: true, tension: 0.4,
        pointBackgroundColor: '#6c47ff', pointRadius: 4
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: {
          ticks: { callback: v => '₹' + v.toLocaleString('en-IN'), font: { size: 11 } },
          grid: { color: '#f0f0f0' }
        },
        x: { ticks: { font: { size: 11 } }, grid: { display: false } }
      }
    }
  });
}
setTimeout(initForecastChart, 100);

// Document Upload
function markUploaded(id, name) {
  const el = document.getElementById(id);
  el.classList.add('uploaded');
  el.querySelector('h4').textContent = name + ' ✓';
  el.querySelector('p').textContent = 'Uploaded successfully';
  showToast(name + ' uploaded successfully!');
}

// Manager actions
function approveApp(btn) {
  const row = btn.closest('tr');
  row.querySelector('.badge').className = 'badge badge-success';
  row.querySelector('.badge').textContent = 'Approved';
  btn.closest('.action-btns').innerHTML = '<span style="color:var(--success);font-size:13px;font-weight:600">✓ Approved</span>';
  showToast('Application approved!');
}
function rejectApp(btn) {
  const row = btn.closest('tr');
  row.querySelector('.badge').className = 'badge badge-danger';
  row.querySelector('.badge').textContent = 'Rejected';
  btn.closest('.action-btns').innerHTML = '<span style="color:var(--danger);font-size:13px;font-weight:600">✗ Rejected</span>';
  showToast('Application rejected.');
}

// Modal
function openModal(type) {
  document.getElementById('authModal').classList.add('open');
  toggleAuth(type);
}
function closeModal() {
  document.getElementById('authModal').classList.remove('open');
}
document.getElementById('authModal').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});
function toggleAuth(type) {
  document.getElementById('loginForm').style.display = type === 'login' ? 'block' : 'none';
  document.getElementById('registerForm').style.display = type === 'register' ? 'block' : 'none';
  document.getElementById('loginTab').classList.toggle('active', type === 'login');
  document.getElementById('registerTab').classList.toggle('active', type === 'register');
  document.getElementById('modalTitle').textContent = type === 'login' ? 'Welcome Back' : 'Create Your Account';
}

// Toast
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = '✦ ' + msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}
</script>
</body>
</html>