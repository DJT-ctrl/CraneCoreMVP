import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Terminal, Building2, Zap, Shield, Database, MapPin, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/layout/Footer";
import { trustLogos } from "@/constants/landingMockData";

export default function Landing() {
  const [commandText, setCommandText] = useState("");
  const placeholder = "analyze blueprint --optimize costs --region EU";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= placeholder.length) {
        setCommandText(placeholder.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 50);
    return () => clearInterval(interval);
  }, [placeholder]);

  return (
    <div className="w-full bg-background">
      {/* Hero and Content Sections */}
      <div className="min-h-screen bg-background relative overflow-hidden">
        {/* Blueprint Grid Background */}
        <div className="absolute inset-0 blueprint-grid opacity-30" />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />

      {/* 3D Wireframe Building */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="relative w-96 h-96 opacity-20">
          <div className="absolute inset-0 rotate-wireframe" style={{ perspective: "1000px" }}>
            <WireframeBuilding />
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
            <Building2 className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold">Crane Core Group</span>
        </Link>
        <div className="flex items-center gap-4">
          <Link to="/login">
            <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
              Login
            </Button>
          </Link>
          <Link to="/signup">
            <Button className="bg-primary hover:bg-primary/90">
              Get Started
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-200px)] px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Now optimizing 500+ EU projects
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Turn <span className="text-gradient-primary">Blueprints</span>
            <br />
            into Balance Sheets.
          </h1>

          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            AI-powered construction optimization for European projects. 
            Reduce material costs, ensure compliance, and accelerate delivery.
          </p>

          {/* Command Line Input */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="max-w-2xl mx-auto mb-8"
          >
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/50 to-primary/30 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative bg-card border border-border rounded-xl overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-2 border-b border-border bg-secondary/30">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-destructive/60" />
                    <div className="w-3 h-3 rounded-full bg-warning/60" />
                    <div className="w-3 h-3 rounded-full bg-success/60" />
                  </div>
                  <span className="text-xs text-muted-foreground font-mono">structureai-cli</span>
                </div>
                <div className="flex items-center px-4 py-4">
                  <Terminal className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                  <input
                    type="text"
                    value={commandText}
                    readOnly
                    className="flex-1 bg-transparent text-foreground font-mono text-sm focus:outline-none"
                    placeholder={placeholder}
                  />
                  <span className="w-2 h-5 bg-primary animate-pulse" />
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/signup">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 glow-primary-hover">
                Start Free Trial
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="border-border hover:bg-accent">
              Watch Demo
            </Button>
          </motion.div>
        </motion.div>

        {/* Trust Logos */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="absolute bottom-12 left-0 right-0"
        >
          <p className="text-center text-xs text-muted-foreground mb-6">
            Compliant with European standards
          </p>
          <div className="flex items-center justify-center gap-8 md:gap-12">
            {trustLogos.map((logo, i) => (
              <motion.div
                key={logo.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 0.4, y: 0 }}
                transition={{ delay: 0.9 + i * 0.1 }}
                whileHover={{ opacity: 0.8 }}
                className="text-muted-foreground font-mono text-sm tracking-wider cursor-default"
              >
                {logo.abbr}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
      </div>

      {/* Second Landing Section - Digital Twin */}
      <div className="relative min-h-screen bg-background py-24">
        <div className="absolute inset-0 blueprint-grid opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-background" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm mb-6"
            >
              <Zap className="w-4 h-4" />
              Enterprise Edition 2.0
            </motion.div>
            
            <h2 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
              Architecture
              <br />
              <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-primary via-cyan-400 to-blue-500">
                Reimagined.
              </span>
            </h2>

            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Transform seamlessly from 2D blueprints to immersive 3D digital twins. Crane Core Group synthesizes complex data into sovereign architectural insights.
            </p>
          </motion.div>

          {/* Feature Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
            {/* Left Column - Main Feature */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-card border border-border/50 rounded-2xl p-8 lg:p-12 relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <Building2 className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-3xl font-bold mb-4">3D Neural Mesh</h3>
                <p className="text-muted-foreground text-lg mb-6">
                  AI-powered 3D reconstruction that captures every architectural nuance. From floor plans to fully textured models in minutes.
                </p>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">Photorealistic rendering</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">Real-time collaboration</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">Export to major CAD formats</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column - Feature Highlights */}
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                className="bg-card border border-border/50 rounded-xl p-6 hover:border-primary/50 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-success/10 flex items-center justify-center flex-shrink-0">
                    <Zap className="w-6 h-6 text-success" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Save 20% Cost</h4>
                    <p className="text-muted-foreground text-sm">
                      Intelligent material optimization identifies cost-saving opportunities automatically.
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="bg-card border border-border/50 rounded-xl p-6 hover:border-primary/50 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Database className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">3D Neural Mesh</h4>
                    <p className="text-muted-foreground text-sm">
                      Advanced geometric analysis with AI-driven accuracy and precision detection.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* The Sovereign Dashboard Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h3 className="text-4xl md:text-5xl font-bold mb-4">
              The Sovereign
              <br />
              <span className="italic text-muted-foreground">Dashboard.</span>
            </h3>
            <p className="text-muted-foreground text-lg">
              TOTAL OVERSIGHT. INTEGRATED STRUCTURAL METRICS.
            </p>
          </motion.div>

          {/* Features Grid Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            {/* Real-time Monitoring */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-card border border-border/50 rounded-2xl p-8 group hover:border-primary/50 transition-colors"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <h4 className="text-2xl font-bold mb-3">Real-time drone telemetry and site mapping.</h4>
              <p className="text-muted-foreground mb-6">
                Deploy high-altitude visual intelligence to capture millimetric changes in your site's topography and structural progress.
              </p>
              <Link to="/app/scanner">
                <Button variant="ghost" className="text-primary hover:text-primary hover:bg-primary/10 p-0">
                  Explore Fleet <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </motion.div>

            {/* Autonomous Fleet Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col justify-center"
            >
              <div className="bg-card border border-border/50 rounded-2xl p-8">
                <p className="text-primary font-mono text-sm mb-4">AUTONOMOUS FLEET</p>
                <div className="space-y-6">
                  <div>
                    <h5 className="text-4xl font-bold mb-2">1:3:T</h5>
                    <p className="text-muted-foreground text-sm">SITES SYNCED PER DAY</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-success/10 flex items-center justify-center">
                      <Zap className="w-6 h-6 text-success" />
                    </div>
                    <div>
                      <p className="font-semibold">Peak Intelligence</p>
                      <p className="text-xs text-muted-foreground">Real-time analysis engine</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* BIM Integration Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-card border border-border/50 rounded-2xl p-12 mb-20 grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            <div>
              <h4 className="text-2xl font-bold mb-4">BIM Integration</h4>
              <p className="text-muted-foreground mb-6">
                Native support for all major architectural schemas with seamless 3D conversion.
              </p>
              <div className="space-y-3">
                <div className="text-sm text-foreground flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  Revit, SketchUp, ArchiCAD compatible
                </div>
                <div className="text-sm text-foreground flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  Automated layer extraction and analysis
                </div>
                <div className="text-sm text-foreground flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  Real-time synchronization with design changes
                </div>
              </div>
              <div className="mt-8">
                <div className="text-6xl font-bold text-primary">↗</div>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <div className="bg-secondary/50 rounded-xl p-8 text-center">
                <Shield className="w-12 h-12 text-primary mx-auto mb-4" />
                <p className="font-mono text-sm text-muted-foreground">Native Schema Support</p>
              </div>
            </div>
          </motion.div>

          {/* Safety Protocols Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20"
          >
            <div className="flex items-center justify-center">
              <div className="bg-secondary/50 rounded-xl p-12">
                <Shield className="w-16 h-16 text-primary" />
              </div>
            </div>
            <div className="bg-card border border-border/50 rounded-2xl p-8 md:p-12">
              <p className="text-primary font-mono text-sm mb-4">SAFETY PROTOCOLS</p>
              <h4 className="text-3xl font-bold mb-4">Predictive risk analysis using Crane Core AI.</h4>
              <p className="text-muted-foreground mb-8">
                Identify structural vulnerabilities before they become liabilities.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-sm">
                  <CheckCircle className="w-4 h-4 text-success flex-shrink-0" />
                  <span>FATIGUE MONITORING</span>
                </li>
                <li className="flex items-center gap-3 text-sm">
                  <CheckCircle className="w-4 h-4 text-success flex-shrink-0" />
                  <span>STRUCTURAL STRESS ALERTS</span>
                </li>
                <li className="flex items-center gap-3 text-sm">
                  <CheckCircle className="w-4 h-4 text-success flex-shrink-0" />
                  <span>REGULATORY COMPLIANCE CHECKS</span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Enterprise Tiers Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="py-24 w-full"
          >
            <div className="mb-16">
              <h3 className="text-5xl md:text-6xl font-bold mb-4">
                Enterprise Tiers
              </h3>
              <p className="text-xl text-muted-foreground">
                Scaled for boutique firms to national conglomerates.
              </p>
            </div>

            {/* Pricing Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {/* Essential Tier */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-card border border-border rounded-2xl p-8 flex flex-col justify-between"
              >
                <div>
                  <p className="text-muted-foreground font-mono text-sm tracking-widest mb-4">ESSENTIAL</p>
                  <div className="mb-6">
                    <h4 className="text-4xl font-bold mb-1">€149<span className="text-lg text-muted-foreground">/mo</span></h4>
                  </div>
                  <p className="text-muted-foreground mb-8">
                    Perfect for residential contractors managing up to 3 projects.
                  </p>
                  <ul className="space-y-4 mb-8">
                    <li className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                      <span className="text-sm">2D PDF to DXF</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                      <span className="text-sm">Cost Estimation</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                      <span className="text-sm">5GB Cloud Storage</span>
                    </li>
                  </ul>
                </div>
                <Link to="/signup" className="w-full">
                  <Button variant="outline" className="w-full border-border hover:bg-accent">
                    GET STARTED
                  </Button>
                </Link>
              </motion.div>

              {/* Professional Tier - Featured */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <div className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-xs font-bold tracking-widest">
                    MOST POPULAR
                  </div>
                </div>
                <div className="bg-card border border-primary/50 rounded-2xl p-8 flex flex-col justify-between h-full shadow-lg">
                  <div>
                    <p className="text-muted-foreground font-mono text-sm tracking-widest mb-4">PROFESSIONAL</p>
                    <div className="mb-6">
                      <h4 className="text-4xl font-bold mb-1">€549<span className="text-lg text-muted-foreground">/mo</span></h4>
                    </div>
                    <p className="text-muted-foreground mb-8">
                      Full 3D/BIM suite for established commercial firms.
                    </p>
                    <ul className="space-y-4 mb-8">
                      <li className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                        <span className="text-sm">All Essential Features</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                        <span className="text-sm">2D to 3D BIM Generator</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                        <span className="text-sm">Predictive Pricing API</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                        <span className="text-sm">Priority Site Support</span>
                      </li>
                    </ul>
                  </div>
                  <div className="space-y-3">
                    <Link to="/signup" className="w-full">
                      <Button className="w-full bg-primary hover:bg-primary/90">
                        UPGRADE TO PRO
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>

              {/* Enterprise Tier */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="bg-card border border-border rounded-2xl p-8 flex flex-col justify-between"
              >
                <div>
                  <p className="text-muted-foreground font-mono text-sm tracking-widest mb-4">CUSTOM</p>
                  <h4 className="text-3xl font-bold mb-1">Enterprise</h4>
                  <p className="text-muted-foreground mb-8">
                    Dedicated AI training for large-scale infrastructure projects.
                  </p>
                  <ul className="space-y-4 mb-8">
                    <li className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                      <span className="text-sm">Custom AI Models</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                      <span className="text-sm">On-Premise Deployment</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                      <span className="text-sm">SLA Guarantee</span>
                    </li>
                  </ul>
                </div>
                <Button variant="outline" className="w-full border-border hover:bg-accent">
                  CONTACT SALES
                </Button>
              </motion.div>
            </div>
          </motion.div>

          {/* Final CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center py-20"
          >
            <h3 className="text-5xl md:text-6xl font-bold mb-4">
              Secure your site's
              <br />
              <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-400">
                digital twin
              </span>{" "}
              today.
            </h3>
            <p className="text-muted-foreground text-lg mb-12">
              Enterprise-grade infrastructure for construction intelligence
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/signup">
                <Button size="lg" className="bg-primary hover:bg-primary/90 px-8">
                  Request Access
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-border hover:bg-accent">
                Project Demonstration
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-8">
              PROPRIETARY QUANTUM TECH • 128-BIT ENCRYPTION
            </p>
          </motion.div>
        </div>
      </div>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}

function WireframeBuilding() {
  return (
    <svg
      viewBox="0 0 200 200"
      className="w-full h-full"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.5"
    >
      <rect x="40" y="60" width="120" height="120" className="text-primary" />
      <polygon points="100,20 40,60 160,60" className="text-primary" />
      {[0, 1, 2, 3].map((row) =>
        [0, 1, 2].map((col) => (
          <rect
            key={`${row}-${col}`}
            x={55 + col * 35}
            y={75 + row * 25}
            width="20"
            height="15"
            className="text-primary/60"
          />
        ))
      )}
      <line x1="40" y1="60" x2="20" y2="40" className="text-primary/30" />
      <line x1="160" y1="60" x2="180" y2="40" className="text-primary/30" />
      <line x1="40" y1="180" x2="20" y2="200" className="text-primary/30" />
      <line x1="160" y1="180" x2="180" y2="200" className="text-primary/30" />
    </svg>
  );
}
