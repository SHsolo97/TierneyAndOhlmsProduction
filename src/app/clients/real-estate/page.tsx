import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LeadForm } from "@/components/lead-form"
import { Home, CheckCircle, ArrowRight, Building, TrendingUp, Users, MapPin, Calculator, Key, Briefcase } from "lucide-react"
import Link from "next/link"

export default function RealEstatePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <div className="w-20 h-20 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-6">
              <Home className="w-10 h-10 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Real Estate <span className="text-primary">Financial Solutions</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Specialized financial services for property investors, developers, and real estate 
              professionals managing complex portfolios and transactions.
            </p>
            <Button size="lg" className="text-lg px-8 py-6" asChild>
              <Link href="/contact">
                Schedule Real Estate Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Real Estate Overview */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Strategic Real Estate Financial Management
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Real estate investments require specialized financial expertise. From portfolio analysis 
                to tax optimization, we provide comprehensive services to maximize your property 
                investments and streamline operations.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold">Portfolio Analysis</h3>
                    <p className="text-muted-foreground">Comprehensive analysis of property performance and investment returns.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold">Tax Optimization</h3>
                    <p className="text-muted-foreground">Strategic tax planning for depreciation, 1031 exchanges, and deductions.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold">Cash Flow Management</h3>
                    <p className="text-muted-foreground">Optimize rental income, manage expenses, and improve property profitability.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-primary/20 to-primary/10 rounded-lg flex items-center justify-center">
                <Home className="w-32 h-32 text-primary" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Real Estate Client Types */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Real Estate Clients We Serve</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We partner with diverse real estate professionals and investors to optimize their 
              financial performance and growth strategies.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            <Card>
              <CardHeader>
                <Building className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Property Management Companies</CardTitle>
                <CardDescription>
                  Professional property managers overseeing residential and commercial portfolios.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <TrendingUp className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Real Estate Developers</CardTitle>
                <CardDescription>
                  Development companies managing complex projects from acquisition to completion.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Briefcase className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Investment Firms</CardTitle>
                <CardDescription>
                  Real estate investment companies and funds managing institutional capital.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Users className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Individual Investors</CardTitle>
                <CardDescription>
                  High-net-worth individuals building and managing real estate portfolios.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Key className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Real Estate Agents</CardTitle>
                <CardDescription>
                  Top-producing agents and brokerages with complex financial needs.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <MapPin className="w-8 h-8 text-primary mb-2" />
                <CardTitle>REITs</CardTitle>
                <CardDescription>
                  Real Estate Investment Trusts requiring specialized reporting and compliance.
                </CardDescription>
              </CardHeader>
            </Card>

          </div>
        </div>
      </section>

      {/* Real Estate Services */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Specialized Real Estate Services</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive financial solutions designed specifically for real estate professionals and investors.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Calculator className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Investment Analysis</h3>
                  <p className="text-muted-foreground">
                    Comprehensive property analysis, ROI calculations, and investment 
                    performance tracking for informed decision-making.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Tax Strategy & Planning</h3>
                  <p className="text-muted-foreground">
                    Advanced tax strategies including depreciation optimization, 
                    1031 exchanges, and entity structuring.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Building className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Property Management Accounting</h3>
                  <p className="text-muted-foreground">
                    Complete accounting services for rental properties including 
                    tenant management and maintenance tracking.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Development Project Management</h3>
                  <p className="text-muted-foreground">
                    Financial oversight for development projects from land acquisition 
                    through construction and sales.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Key className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Transaction Support</h3>
                  <p className="text-muted-foreground">
                    Due diligence, closing coordination, and financial analysis 
                    for property acquisitions and dispositions.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Investor Reporting</h3>
                  <p className="text-muted-foreground">
                    Professional reporting packages for partners, lenders, 
                    and stakeholders with detailed performance metrics.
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
                Maximize Your Real Estate Investment Returns
              </h2>
              <p className="text-xl opacity-90">
                Partner with real estate financial specialists who understand property investments, 
                tax strategies, and market dynamics. Let's optimize your portfolio performance.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" variant="secondary" className="text-lg px-8 py-6" asChild>
                  <Link href="/clients">View All Client Types</Link>
                </Button>
                <Button size="lg" className="text-lg px-8 py-6 bg-white text-primary hover:bg-white/90" asChild>
                  <Link href="/contact">Schedule Property Analysis</Link>
                </Button>
              </div>
            </div>
            
            <div>
              <LeadForm 
                title="Real Estate Financial Consultation"
                description="Tell us about your property portfolio and investment goals."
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