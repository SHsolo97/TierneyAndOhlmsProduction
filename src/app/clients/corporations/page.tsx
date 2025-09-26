import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LeadForm } from "@/components/lead-form"
import { Building, CheckCircle, ArrowRight, TrendingUp, Shield, Users, BarChart, Settings, Factory, Globe } from "lucide-react"
import Link from "next/link"

export default function CorporationsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <div className="w-20 h-20 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-6">
              <Building className="w-10 h-10 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Corporate <span className="text-primary">Financial Solutions</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Comprehensive financial management and strategic guidance for established corporations 
              seeking to optimize operations and drive sustainable growth.
            </p>
            <Button size="lg" className="text-lg px-8 py-6" asChild>
              <Link href="/contact">
                Schedule Corporate Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Corporate Overview */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Enterprise-Level Financial Excellence
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                We understand the complex financial challenges that corporations face. Our experienced team 
                provides strategic financial management, compliance oversight, and growth-focused solutions 
                tailored to your enterprise needs.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold">Strategic Financial Planning</h3>
                    <p className="text-muted-foreground">Long-term financial strategies aligned with corporate objectives.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold">Compliance Management</h3>
                    <p className="text-muted-foreground">Ensure adherence to complex regulatory requirements.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold">Multi-Location Support</h3>
                    <p className="text-muted-foreground">Coordinated financial management across multiple locations.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-primary/20 to-primary/10 rounded-lg flex items-center justify-center">
                <Building className="w-32 h-32 text-primary" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Client Types */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Corporate Clients We Serve</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We partner with diverse corporations across industries to provide tailored financial solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            <Card>
              <CardHeader>
                <TrendingUp className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Mid-Market Companies</CardTitle>
                <CardDescription>
                  Growing companies with revenues between $10M-$1B seeking strategic financial guidance.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Globe className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Multi-Location Enterprises</CardTitle>
                <CardDescription>
                  Businesses operating across multiple locations requiring coordinated financial management.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Factory className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Manufacturing Companies</CardTitle>
                <CardDescription>
                  Industrial and manufacturing firms with complex inventory and operational financial needs.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Settings className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Technology Firms</CardTitle>
                <CardDescription>
                  Tech companies managing rapid growth, R&D investments, and scaling challenges.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <BarChart className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Public Companies</CardTitle>
                <CardDescription>
                  Publicly traded corporations requiring SEC compliance and investor reporting.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Shield className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Professional Services</CardTitle>
                <CardDescription>
                  Large professional service firms including law, consulting, and engineering companies.
                </CardDescription>
              </CardHeader>
            </Card>

          </div>
        </div>
      </section>

      {/* Services for Corporations */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Corporate Financial Services</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive financial solutions designed for corporate complexity and scale.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <BarChart className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Financial Analysis & Reporting</h3>
                  <p className="text-muted-foreground">
                    Comprehensive financial analysis, management reporting, and performance metrics 
                    to support strategic decision-making.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Risk Management</h3>
                  <p className="text-muted-foreground">
                    Identify, assess, and mitigate financial risks while implementing robust 
                    internal controls and compliance frameworks.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Strategic Planning</h3>
                  <p className="text-muted-foreground">
                    Long-term financial planning, budgeting, and forecasting to support 
                    corporate growth and expansion initiatives.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Settings className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Process Optimization</h3>
                  <p className="text-muted-foreground">
                    Streamline financial processes, implement automation, and improve 
                    operational efficiency across the organization.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Team Development</h3>
                  <p className="text-muted-foreground">
                    Financial team training, mentoring, and development to build 
                    internal capabilities and expertise.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Globe className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">M&A Support</h3>
                  <p className="text-muted-foreground">
                    Financial due diligence, valuation support, and integration planning 
                    for mergers and acquisitions.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">
                Partner with Corporate Financial Experts
              </h2>
              <p className="text-xl opacity-90">
                Join leading corporations who trust us with their most complex financial challenges. 
                Let's discuss how we can support your enterprise growth.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" variant="secondary" className="text-lg px-8 py-6" asChild>
                  <Link href="/clients">View All Client Types</Link>
                </Button>
                <Button size="lg" className="text-lg px-8 py-6 bg-white text-primary hover:bg-white/90" asChild>
                  <Link href="/contact">Schedule Corporate Meeting</Link>
                </Button>
              </div>
            </div>
            
            <div>
              <LeadForm 
                title="Corporate Financial Consultation"
                description="Tell us about your corporation's financial needs and goals."
                className="bg-background text-foreground shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t py-12">
        <div className="container mx-auto px-4">
          <div className="text-center text-muted-foreground">
            <p>&copy; 2024 Tierney and Ohlms. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}