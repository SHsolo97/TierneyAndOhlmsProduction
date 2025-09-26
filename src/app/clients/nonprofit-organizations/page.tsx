import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LeadForm } from "@/components/lead-form"
import { Heart, CheckCircle, ArrowRight, Users, Shield, BookOpen, Handshake, Award, Globe } from "lucide-react"
import Link from "next/link"

export default function NonprofitOrganizationsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <div className="w-20 h-20 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-6">
              <Heart className="w-10 h-10 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Nonprofit <span className="text-primary">Financial Solutions</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Specialized financial services for mission-driven organizations focused on making 
              a positive impact while maintaining fiscal responsibility and transparency.
            </p>
            <Button size="lg" className="text-lg px-8 py-6" asChild>
              <Link href="/contact">
                Start Your Nonprofit Journey
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Nonprofit Overview */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Mission-Focused Financial Management
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                We understand that nonprofits have unique financial needs and regulatory requirements. 
                Our specialized services help you maintain transparency, maximize impact, and ensure 
                compliance while focusing on your mission.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold">Grant Management</h3>
                    <p className="text-muted-foreground">Expert handling of grant funds and compliance reporting.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold">Donor Stewardship</h3>
                    <p className="text-muted-foreground">Financial transparency and reporting for donor confidence.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold">IRS Compliance</h3>
                    <p className="text-muted-foreground">Ensure ongoing compliance with tax-exempt status requirements.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-primary/20 to-primary/10 rounded-lg flex items-center justify-center">
                <Heart className="w-32 h-32 text-primary" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nonprofit Types */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Nonprofit Organizations We Serve</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We partner with diverse nonprofit organizations to maximize their impact and ensure financial sustainability.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            <Card>
              <CardHeader>
                <Heart className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Charitable Foundations</CardTitle>
                <CardDescription>
                  Private and community foundations managing endowments and grant distributions.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Users className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Social Service Organizations</CardTitle>
                <CardDescription>
                  Organizations providing direct services to communities in need.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <BookOpen className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Educational Nonprofits</CardTitle>
                <CardDescription>
                  Educational organizations, museums, and research institutions.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Handshake className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Religious Organizations</CardTitle>
                <CardDescription>
                  Churches, temples, and faith-based organizations with special reporting needs.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Globe className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Environmental Groups</CardTitle>
                <CardDescription>
                  Conservation and environmental advocacy organizations.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Award className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Arts & Culture</CardTitle>
                <CardDescription>
                  Arts organizations, cultural institutions, and performing arts groups.
                </CardDescription>
              </CardHeader>
            </Card>

          </div>
        </div>
      </section>

      {/* Nonprofit Services */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Specialized Nonprofit Services</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Tailored financial solutions designed specifically for nonprofit organizations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Grant Management</h3>
                  <p className="text-muted-foreground">
                    Complete grant lifecycle management including applications, compliance tracking, 
                    and detailed reporting to funders.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Board Reporting</h3>
                  <p className="text-muted-foreground">
                    Clear, comprehensive financial reports for board meetings and 
                    governance oversight requirements.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Heart className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Fundraising Strategy</h3>
                  <p className="text-muted-foreground">
                    Financial planning and analysis to support fundraising efforts 
                    and donor stewardship programs.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <BookOpen className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Compliance Oversight</h3>
                  <p className="text-muted-foreground">
                    Ensure ongoing compliance with IRS regulations, state requirements, 
                    and funder specifications.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Impact Measurement</h3>
                  <p className="text-muted-foreground">
                    Financial frameworks to measure and report on program effectiveness 
                    and mission impact.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Handshake className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Donor Relations</h3>
                  <p className="text-muted-foreground">
                    Financial transparency tools and reporting to build trust and 
                    maintain strong donor relationships.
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
                Amplify Your Mission with Expert Financial Support
              </h2>
              <p className="text-xl opacity-90">
                Focus on your mission while we handle the financial complexities. Partner with 
                specialists who understand the unique needs of nonprofit organizations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" variant="secondary" className="text-lg px-8 py-6" asChild>
                  <Link href="/clients">View All Client Types</Link>
                </Button>
                <Button size="lg" className="text-lg px-8 py-6 bg-white text-primary hover:bg-white/90" asChild>
                  <Link href="/contact">Schedule Nonprofit Consultation</Link>
                </Button>
              </div>
            </div>
            
            <div>
              <LeadForm 
                title="Nonprofit Financial Consultation"
                description="Tell us about your organization's mission and financial needs."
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