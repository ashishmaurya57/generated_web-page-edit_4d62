html
<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Nexus | Enterprise SaaS Platform</title>
    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <!-- Font Awesome for Icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">

    <style>
        /* --- CSS Variables & Theming --- */
        :root {
            /* Light Theme */
            --bg-body: #ffffff;
            --bg-secondary: #f8fafc;
            --bg-card: #ffffff;
            --text-main: #0f172a;
            --text-muted: #64748b;
            --primary: #4f46e5; /* Indigo 600 */
            --primary-hover: #4338ca;
            --accent: #0ea5e9; /* Sky 500 */
            --border: #e2e8f0;
            --shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
            --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
            --nav-height: 70px;
            --transition: all 0.3s ease;
        }

        [data-theme="dark"] {
            /* Dark Theme */
            --bg-body: #0f172a; /* Slate 900 */
            --bg-secondary: #1e293b; /* Slate 800 */
            --bg-card: #1e293b;
            --text-main: #f8fafc;
            --text-muted: #94a3b8;
            --primary: #6366f1; /* Indigo 500 */
            --primary-hover: #818cf8;
            --accent: #38bdf8; /* Sky 400 */
            --border: #334155;
            --shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.5);
            --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.5);
        }

        /* --- Global Reset & Base Styles --- */
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Inter', sans-serif;
            background-color: var(--bg-body);
            color: var(--text-main);
            line-height: 1.6;
            transition: background-color 0.3s ease, color 0.3s ease;
            overflow-x: hidden;
        }

        a {
            text-decoration: none;
            color: inherit;
        }

        ul {
            list-style: none;
        }

        img {
            max-width: 100%;
            display: block;
        }

        /* --- Layout Utilities --- */
        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 20px;
        }

        .section-padding {
            padding: 80px 0;
        }

        .text-center { text-align: center; }
        
        .grid {
            display: grid;
            gap: 2rem;
        }

        .grid-2 { grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); }
        .grid-3 { grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); }

        /* --- Header & Navigation --- */
        header {
            height: var(--nav-height);
            background-color: var(--bg-body);
            border-bottom: 1px solid var(--border);
            position: sticky;
            top: 0;
            z-index: 1000;
            display: flex;
            align-items: center;
            transition: background-color 0.3s ease, border-color 0.3s ease;
        }

        .nav-container {
            display: flex;
            justify-content: space-between;
            align-items: center;
            width: 100%;
        }

        .logo {
            font-size: 1.5rem;
            font-weight: 800;
            color: var(--primary);
            letter-spacing: -0.5px;
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .nav-links {
            display: flex;
            gap: 30px;
        }

        .nav-link {
            font-weight: 500;
            color: var(--text-muted);
            transition: var(--transition);
            cursor: pointer;
            position: relative;
        }

        .nav-link:hover, .nav-link.active {
            color: var(--primary);
        }

        .nav-link.active::after {
            content: '';
            position: absolute;
            bottom: -24px;
            left: 0;
            width: 100%;
            height: 3px;
            background-color: var(--primary);
            border-radius: 3px 3px 0 0;
        }

        .header-actions {
            display: flex;
            align-items: center;
            gap: 15px;
        }

        /* --- Theme Toggle Button --- */
        .theme-toggle {
            background: transparent;
            border: 1px solid var(--border);
            color: var(--text-main);
            width: 40px;
            height: 40px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: var(--transition);
        }

        .theme-toggle:hover {
            background-color: var(--bg-secondary);
            border-color: var(--primary);
        }

        /* --- Buttons --- */
        .btn {
            display: inline-block;
            padding: 12px 24px;
            border-radius: 8px;
            font-weight: 600;
            cursor: pointer;
            transition: var(--transition);
            border: none;
            font-size: 1rem;
        }

        .btn-primary {
            background-color: var(--primary);
            color: white;
            box-shadow: 0 4px 14px 0 rgba(79, 70, 229, 0.39);
        }

        .btn-primary:hover {
            background-color: var(--primary-hover);
            transform: translateY(-2px);
        }

        .btn-outline {
            background-color: transparent;
            border: 2px solid var(--border);
            color: var(--text-main);
        }

        .btn-outline:hover {
            border-color: var(--primary);
            color: var(--primary);
        }

        /* --- SPA View Management --- */
        .view-section {
            display: none;
            animation: fadeIn 0.5s ease;
        }

        .view-section.active {
            display: block;
        }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }

        /* --- Hero Section --- */
        .hero {
            padding: 100px 0;
            display: flex;
            align-items: center;
            min-height: calc(100vh - var(--nav-height));
        }

        .hero-content {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 4rem;
            align-items: center;
        }

        .hero-text h1 {
            font-size: 3.5rem;
            line-height: 1.1;
            margin-bottom: 1.5rem;
            background: linear-gradient(135deg, var(--text-main) 0%, var(--primary) 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }

        .hero-text p {
            font-size: 1.25rem;
            color: var(--text-muted);
            margin-bottom: 2rem;
            max-width: 500px;
        }

        .hero-image img {
            border-radius: 20px;
            box-shadow: var(--shadow-lg);
            width: 100%;
            height: auto;
            object-fit: cover;
        }

        /* --- Features Section --- */
        .section-header {
            margin-bottom: 3rem;
            max-width: 700px;
            margin-left: auto;
            margin-right: auto;
        }

        .section-header h2 {
            font-size: 2.5rem;
            margin-bottom: 1rem;
        }

        .section-header p {
            color: var(--text-muted);
            font-size: 1.1rem;
        }

        .feature-card {
            background-color: var(--bg-card);
            padding: 2rem;
            border-radius: 12px;
            border: 1px solid var(--border);
            transition: var(--transition);
        }

        .feature-card:hover {
            transform: translateY(-5px);
            box-shadow: var(--shadow-lg);
            border-color: var(--primary);
        }

        .feature-icon {
            width: 50px;
            height: 50px;
            background-color: rgba(79, 70, 229, 0.1);
            color: var(--primary);
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.5rem;
            margin-bottom: 1.5rem;
        }

        .feature-card h3 {
            margin-bottom: 0.75rem;
            font-size: 1.25rem;
        }

        .feature-card p {
            color: var(--text-muted);
            font-size: 0.95rem;
        }

        /* --- Pricing Section --- */
        .pricing-card {
            background-color: var(--bg-card);
            border: 1px solid var(--border);
            border-radius: 16px;
            padding: 2.5rem;
            text-align: center;
            transition: var(--transition);
            position: relative;
            overflow: hidden;
        }

        .pricing-card.popular {
            border-color: var(--primary);
            box-shadow: var(--shadow-lg);
        }

        .popular-badge {
            position: absolute;
            top: 20px;
            right: -30px;
            background: var(--primary);
            color: white;
            padding: 5px 40px;
            transform: rotate(45deg);
            font-size: 0.8rem;
            font-weight: 700;
        }

        .price {
            font-size: 3rem;
            font-weight: 800;
            margin: 1.5rem 0;
            color: var(--text-main);
        }

        .price span {
            font-size: 1rem;
            color: var(--text-muted);
            font-weight: 400;
        }

        .pricing-features {
            margin: 2rem 0;
            text-align: left;
        }

        .pricing-features li {
            margin-bottom: 0.75rem;
            color: var(--text-muted);
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .pricing-features li i {
            color: var(--primary);
        }

        /* --- Team Section --- */
        .team-card {
            background-color: var(--bg-card);
            border: 1px solid var(--border);
            border-radius: 16px;
            padding: 2rem;
            text-align: center;
            transition: var(--transition);
        }

        .team-card:hover {
            transform: translateY(-5px);
            box-shadow: var(--shadow-lg);
        }

        .team-avatar {
            width: 120px;
            height: 120px;
            border-radius: 50%;
            object-fit: cover;
            margin: 0 auto 1.5rem;
            border: 4px solid var(--bg-secondary);
        }

        .team-role {
            display: inline-block;
            background-color: rgba(14, 165, 233, 0.1);
            color: var(--accent);
            padding: 4px 12px;
            border-radius: 20px;
            font-size: 0.8rem;
            font-weight: 600;
            margin-bottom: 1rem;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        .team-card h3 {
            margin-bottom: 0.5rem;
            font-size: 1.25rem;
        }

        .team-card p {
            color: var(--text-muted);
            font-size: 0.95rem;
            margin-bottom: 1.5rem;
        }

        .social-links {
            display: flex;
            justify-content: center;
            gap: 15px;
        }

        .social-links a {
            color: var(--text-muted);
            transition: var(--transition);
        }

        .social-links a:hover {
            color: var(--primary);
        }

        /* --- Contact Section --- */
        .contact-wrapper {
            background-color: var(--bg-card);
            border-radius: 20px;
            box-shadow: var(--shadow-lg);
            overflow: hidden;
            display: grid;
            grid-template-columns: 1fr 1.5fr;
        }

        .contact-info {
            background-color: var(--primary);
            color: white;
            padding: 3rem;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
        }

        .contact-info h3 { font-size: 1.5rem; margin-bottom: 1rem; }
        .contact-info p { opacity: 0.9; margin-bottom: 2rem; }

        .info-item {
            display: flex;
            align-items: center;
            gap: 15px;
            margin-bottom: 1.5rem;
        }

        .info-item i {
            font-size: 1.2rem;
            width: 30px;
        }

        .contact-form {
            padding: 3rem;
        }

        .form-group {
            margin-bottom: 1.5rem;
        }

        .form-group label {
            display: block;
            margin-bottom: 0.5rem;
            font-weight: 500;
            color: var(--text-main);
        }

        .form-control {
            width: 100%;
            padding: 12px 16px;
            border-radius: 8px;
            border: 1px solid var(--border);
            background-color: var(--bg-body);
            color: var(--text-main);
            font-family: inherit;
            transition: var(--transition);
        }

        .form-control:focus {
            outline: none;
            border-color: var(--primary);
            box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1);
        }

        /* --- Footer --- */
        footer {
            background-color: var(--bg-secondary);
            padding: 60px 0 20px;
            border-top: 1px solid var(--border);
            margin-top: auto;
        }

        .footer-grid {
            display: grid;
            grid-template-columns: 2fr 1fr 1fr 1fr;
            gap: 2rem;
            margin-bottom: 3rem;
        }

        .footer-brand p {
            color: var(--text-muted);
            margin-top: 1rem;
            max-width: 300px;
        }

        .footer-col h4 {
            margin-bottom: 1.5rem;
            color: var(--text-main);
        }

        .footer-col ul li {
            margin-bottom: 0.75rem;
        }

        .footer-col ul li a {
            color: var(--text-muted);
            transition: var(--transition);
        }

        .footer-col ul li a:hover {
            color: var(--primary);
        }

        .footer-bottom {
            text-align: center;
            padding-top: 2rem;
            border-top: 1px solid var(--border);
            color: var(--text-muted);
            font-size: 0.9rem;
        }

        /* --- Responsive Design --- */
        @media (max-width: 992px) {
            .hero-content {
                grid-template-columns: 1fr;
                text-align: center;
            }
            .hero-text p { margin: 0 auto 2rem; }
            .contact-wrapper { grid-template-columns: 1fr; }
            .footer-grid { grid-template-columns: 1fr 1fr; }
        }

        @media (max-width: 768px) {
            .nav-links { display: none; } /* Simplified for demo, ideally hamburger menu */
            .hero-text h1 { font-size: 2.5rem; }
            .footer-grid { grid-template-columns: 1fr; }
        }
    </style>
</head>
<body>

    <!-- Header -->
    <header>
        <div class="container nav-container">
            <a href="#" class="logo" onclick="switchView('home')">
                <i class="fa-solid fa-layer-group"></i> Nexus
            </a>
            <nav>
                <ul class="nav-links">
                    <li><a class="nav-link active" onclick="switchView('home')">Home</a></li>
                    <li><a class="nav-link" onclick="switchView('features')">Features</a></li>
                    <li><a class="nav-link" onclick="switchView('pricing')">Pricing</a></li>
                    <li><a class="nav-link" onclick="switchView('team')">Team</a></li>
                    <li><a class="nav-link" onclick="switchView('contact')">Contact</a></li>
                </ul>
            </nav>
            <div class="header-actions">
                <button class="theme-toggle" id="themeToggle" aria-label="Toggle Dark Mode">
                    <i class="fa-solid fa-moon"></i>
                </button>
                <button class="btn btn-primary" onclick="switchView('contact')">Get Started</button>
            </div>
        </div>
    </header>

    <main>
        <!-- HOME PAGE VIEW -->
        <section id="home" class="view-section active">
            <div class="container hero">
                <div class="hero-content">
                    <div class="hero-text">
                        <h1>Orchestrate Your Enterprise Data with Intelligence</h1>
                        <p>Streamline workflows, secure your infrastructure, and scale effortlessly with Nexus. The all-in-one platform for modern data teams.</p>
                        <div style="display: flex; gap: 15px; flex-wrap: wrap; justify-content: center;">
                            <button class="btn btn-primary" onclick="switchView('pricing')">Start Free Trial</button>
                            <button class="btn btn-outline" onclick="switchView('features')">Learn More</button>
                        </div>
                    </div>
                    <div class="hero-image">
                        <!-- Placeholder for dashboard visual -->
                        <img src="https://picsum.photos/seed/dashboard/600/400" alt="Nexus Dashboard Interface">
                    </div>
                </div>
            </div>
            
            <!-- Mini Social Proof -->
            <div class="container" style="padding-bottom: 80px; text-align: center;">
                <p style="color: var(--text-muted); margin-bottom: 20px; font-size: 0.9rem; text-transform: uppercase; letter-spacing: 1px;">Trusted by innovative teams at</p>
                <div style="display: flex; justify-content: center; gap: 40px; opacity: 0.6; flex-wrap: wrap;">
                    <i class="fa-brands fa-aws fa-2x"></i>
                    <i class="fa-brands fa-google fa-2x"></i>
                    <i class="fa-brands fa-stripe fa-2x"></i>
                    <i class="fa-brands fa-airbnb fa-2x"></i>
                </div>
            </div>
        </section>

        <!-- FEATURES PAGE VIEW -->
        <section id="features" class="view-section">
            <div class="container section-padding">
                <div class="section-header text-center">
                    <h2>Everything you need to scale</h2>
                    <p>Powerful features designed to handle the complexity of enterprise data while maintaining simplicity for your team.</p>
                </div>
                <div class="grid grid-3">
                    <div class="feature-card">
                        <div class="feature-icon"><i class="fa-solid fa-bolt"></i></div>
                        <h3>Real-time Sync</h3>
                        <p>Data synchronization happens in milliseconds across all your connected nodes, ensuring consistency everywhere.</p>
                    </div>
                    <div class="feature-card">
                        <div class="feature-icon"><i class="fa-solid fa-shield-halved"></i></div>
                        <h3>Enterprise Security</h3>
                        <p>Bank-grade encryption, SOC2 compliance, and role-based access control built into the core architecture.</p>
                    </div>
                    <div class="feature-card">
                        <div class="feature-icon"><i class="fa-solid fa-chart-pie"></i></div>
                        <h3>Advanced Analytics</h3>
                        <p>Gain deep insights with built-in visualization tools and customizable reporting dashboards.</p>
                    </div>
                    <div class="feature-card">
                        <div class="feature-icon"><i class="fa-solid fa-code-branch"></i></div>
                        <h3>API First</h3>
                        <p>Built for developers. Our robust API allows you to extend functionality and integrate with any tool.</p>
                    </div>
                    <div class="feature-card">
                        <div class="feature-icon"><i class="fa-solid fa-robot"></i></div>
                        <h3>AI Automation</h3>
                        <p>Leverage machine learning to automate repetitive tasks and predict data anomalies before they happen.</p>
                    </div>
                    <div class="feature-card">
                        <div class="feature-icon"><i class="fa-solid fa-users-gear"></i></div>
                        <h3>Team Collaboration</h3>
                        <p>Built-in commenting, version history, and shared workspaces to keep your team aligned.</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- PRICING PAGE VIEW -->
        <section id="pricing" class="view-section">
            <div class="container section-padding">
                <div class="section-header text-center">
                    <h2>Simple, transparent pricing</h2>
                    <p>Choose the plan that fits your organization's needs. No hidden fees.</p>
                </div>
                <div class="grid grid-3">
                    <!-- Starter -->
                    <div class="pricing-card">
                        <h3>Starter</h3>
                        <div class="price">$49<span>/mo</span></div>
                        <p style="color: var(--text-muted);">Perfect for small teams getting started.</p>
                        <ul class="pricing-features">
                            <li><i class="fa-solid fa-check"></i> 5 Team Members</li>
                            <li><i class="fa-solid fa-check"></i> 10GB Storage</li>
                            <li><i class="fa-solid fa-check"></i> Basic Analytics</li>
                            <li><i class="fa-solid fa-check"></i> Email Support</li>
                        </ul>
                        <button class="btn btn-outline" style="width: 100%;">Get Started</button>
                    </div>
                    <!-- Pro -->
                    <div class="pricing-card popular">
                        <div class="popular-badge">POPULAR</div>
                        <h3>Professional</h3>
                        <div class="price">$129<span>/mo</span></div>
                        <p style="color: var(--text-muted);">For growing businesses requiring more power.</p>
                        <ul class="pricing-features">
                            <li><i class="fa-solid fa-check"></i> 20 Team Members</li>
                            <li><i class="fa-solid fa-check"></i> 1TB Storage</li>
                            <li><i class="fa-solid fa-check"></i> Advanced Analytics</li>
                            <li><i class="fa-solid fa-check"></i> Priority Support</li>
                            <li><i class="fa-solid fa-check"></i> API Access</li>
                        </ul>
                        <button class="btn btn-primary" style="width: 100%;">Get Started</button>
                    </div>
                    <!-- Enterprise -->
                    <div class="pricing-card">
                        <h3>Enterprise</h3>
                        <div class="price">Custom</div>
                        <p style="color: var(--text-muted);">Tailored solutions for large scale.</p>
                        <ul class="pricing-features">
                            <li><i class="fa-solid fa-check"></i> Unlimited Members</li>
                            <li><i class="fa-solid fa-check"></i> Unlimited Storage</li>
                            <li><i class="fa-solid fa-check"></i> Custom Integrations</li>
                            <li><i class="fa-solid fa-check"></i> 24/7 Dedicated Support</li>
                            <li><i class="fa-solid fa-check"></i> SLA Guarantee</li>
                        </ul>
                        <button class="btn btn-outline" style="width: 100%;">Contact Sales</button>
                    </div>
                </div>
            </div>
        </section>

        <!-- TEAM PAGE VIEW -->
        <section id="team" class="view-section">
            <div class="container section-padding">
                <div class="section-header text-center">
                    <h2>Meet the Leadership</h2>
                    <p>The visionaries driving Nexus forward. Experienced leaders dedicated to building the future of enterprise software.</p>
                </div>
                <div class="grid grid-2" style="max-width: 900px; margin: 0 auto;">
                    
                    <!-- CEO & Founder -->
                    <div class="team-card">
                        <img src="https://picsum.photos/seed/ceo/200/200" alt="Sarah Jenkins" class="team-avatar">
                        <span class="team-role">CEO & Founder</span>
                        <h3>Sarah Jenkins</h3>
                        <p>Former VP of Engineering at TechGlobal. Sarah founded Nexus with a vision to democratize enterprise data orchestration. She holds an MBA from Stanford and has 15+ years of experience in SaaS.</p>
                        <div class="social-links">
                            <a href="#"><i class="fa-brands fa-linkedin fa-lg"></i></a>
                            <a href="#"><i class="fa-brands fa-twitter fa-lg"></i></a>
                            <a href="#"><i class="fa-solid fa-envelope fa-lg"></i></a>
                        </div>
                    </div>

                    <!-- CTO & Co-Founder -->
                    <div class="team-card">
                        <img src="https://picsum.photos/seed/cto/200/200" alt="David Chen" class="team-avatar">
                        <span class="team-role">CTO & Co-Founder</span>
                        <h3>David Chen</h3>
                        <p>A systems architect and open-source contributor. David leads the technical strategy at Nexus, ensuring our platform remains scalable, secure, and cutting-edge. Previously a Lead Engineer at CloudScale.</p>
                        <div class="social-links">
                            <a href="#"><i class="fa-brands fa-linkedin fa-lg"></i></a>
                            <a href="#"><i class="fa-brands fa-github fa-lg"></i></a>
                            <a href="#"><i class="fa-solid fa-envelope fa-lg"></i></a>
                        </div>
                    </div>

                </div>
            </div>
        </section>

        <!-- CONTACT PAGE VIEW -->
        <section id="contact" class="view-section">
            <div class="container section-padding">
                <div class="section-header text-center">
                    <h2>Get in Touch</h2>
                    <p>Have questions? Ready to transform your workflow? We're here to help.</p>
                </div>
                <div class="contact-wrapper">
                    <div class="contact-info">
                        <div>
                            <h3>Contact Information</h3>
                            <p>Fill out the form and our team will get back to you within 24 hours.</p>
                            
                            <div class="info-item">
                                <i class="fa-solid fa-phone"></i>
                                <span>+1 (555) 123-4567</span>
                            </div>
                            <div class="info-item">
                                <i class="fa-solid fa-envelope"></i>
                                <span>hello@nexus-saas.com</span>
                            </div>
                            <div class="info-item">
                                <i class="fa-solid fa-location-dot"></i>
                                <span>123 Innovation Dr, San Francisco, CA</span>
                            </div>
                        </div>
                        <div class="social-links" style="justify-content: flex-start;">
                            <a href="#" style="color: white;"><i class="fa-brands fa-twitter fa-lg"></i></a>
                            <a href="#" style="color: white;"><i class="fa-brands fa-linkedin fa-lg"></i></a>
                            <a href="#" style="color: white;"><i class="fa-brands fa-facebook fa-lg"></i></a>
                        </div>
                    </div>
                    <div class="contact-form">
                        <form onsubmit="event.preventDefault(); alert('Thank you for your message! This is a demo.');">
                            <div class="grid grid-2" style="margin-bottom: 0;">
                                <div class="form-group">
                                    <label>First Name</label>
                                    <input type="text" class="form-control" placeholder="John">
                                </div>
                                <div class="form-group">
                                    <label>Last Name</label>
                                    <input type="text" class="form-control" placeholder="Doe">
                                </div>
                            </div>
                            <div class="form-group">
                                <label>Email Address</label>
                                <input type="email" class="form-control" placeholder="john@company.com">
                            </div>
                            <div class="form-group">
                                <label>Message</label>
                                <textarea class="form-control" rows="5" placeholder="How can we help you?"></textarea>
                            </div>
                            <button type="submit" class="btn btn-primary" style="width: 100%;">Send Message</button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    </main>

    <!-- Footer -->
    <footer>
        <div class="container">
            <div class="footer-grid">
                <div class="footer-brand">
                    <a href="#" class="logo" onclick="switchView('home')">
                        <i class="fa-solid fa-layer-group"></i> Nexus
                    </a>
                    <p>Empowering enterprises with next-generation data orchestration tools. Secure, scalable, and simple.</p>
                </div>
                <div class="footer-col">
                    <h4>Product</h4>
                    <ul>
                        <li><a href="#" onclick="switchView('features')">Features</a></li>
                        <li><a href="#" onclick="switchView('pricing')">Pricing</a></li>
                        <li><a href="#">Integrations</a></li>
                        <li><a href="#">Changelog</a></li>
                    </ul>
                </div>
                <div class="footer-col">
                    <h4>Company</h4>
                    <ul>
                        <li><a href="#" onclick="switchView('team')">About Us</a></li>
                        <li><a href="#">Careers</a></li>
                        <li><a href="#">Blog</a></li>
                        <li><a href="#" onclick="switchView('contact')">Contact</a></li>
                    </ul>
                </div>
                <div class="footer-col">
                    <h4>Legal</h4>
                    <ul>
                        <li><a href="#">Privacy Policy</a></li>
                        <li><a href="#">Terms of Service</a></li>
                        <li><a href="#">Security</a></li>
                    </ul>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2023 Nexus Enterprise Inc. All rights reserved.</p>
            </div>
        </div>
    </footer>

    <!-- JavaScript for Interactivity -->
    <script>
        // --- Theme Toggle Logic ---
        const themeToggleBtn = document.getElementById('themeToggle');
        const themeIcon = themeToggleBtn.querySelector('i');
        const htmlElement = document.documentElement;

        // Check local storage for preference
        const savedTheme = localStorage.getItem('theme') || 'light';
        htmlElement.setAttribute('data-theme', savedTheme);
        updateIcon(savedTheme);

        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            htmlElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateIcon(newTheme);
        });

        function updateIcon(theme) {
            if (theme === 'dark') {
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
            } else {
                themeIcon.classList.remove('fa-sun');
                themeIcon.classList.add('fa-moon');
            }
        }

        // --- SPA Navigation Logic ---
        function switchView(viewId) {
            // 1. Hide all views
            const views = document.querySelectorAll('.view-section');
            views.forEach(view => {
                view.classList.remove('active');
            });

            // 2. Show target view
            const targetView = document.getElementById(viewId);
            if (targetView) {
                targetView.classList.add('active');
                window.scrollTo(0, 0); // Scroll to top
            }

            // 3. Update Nav Links Active State
            const navLinks = document.querySelectorAll('.nav-link');
            navLinks.forEach(link => {
                link.classList.remove('active');
                // Check if the onclick attribute contains the viewId
                if (link.getAttribute('onclick').includes(viewId)) {
                    link.classList.add('active');
                }
            });
        }
    </script>
</body>
</html>