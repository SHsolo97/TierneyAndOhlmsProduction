import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LeadForm } from "@/components/lead-form"
import { Users, CheckCircle, ArrowRight, Heart, Shield, TrendingUp, PiggyBank, Briefcase, Home, Award } from "lucide-react"
import Link from "next/link"

export default function IndividualsFamiliesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <div className="w-20 h-20 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-6">
              <Users className="w-10 h-10 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Individual & <span className="text-primary">Family Financial Planning</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Personalized financial planning and wealth management services for individuals 
              and families building a secure and prosperous future.
            </p>
            <Button size="lg" className="text-lg px-8 py-6" asChild>
              <Link href="/contact">
                Schedule Personal Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Personal Finance Overview */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Your Financial Future, Our Expertise
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Every individual and family has unique financial goals and challenges. Our personalized 
                approach combines strategic planning, investment management, and tax optimization to 
                help you achieve financial security and peace of mind.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold">Comprehensive Financial Planning</h3>
                    <p className="text-muted-foreground">Holistic planning covering all aspects of your financial life.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold">Retirement Planning</h3>
                    <p className="text-muted-foreground">Strategic planning to ensure a comfortable and secure retirement.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold">Estate Planning</h3>
                    <p className="text-muted-foreground">Protect your legacy and ensure smooth wealth transfer to heirs.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-primary/20 to-primary/10 rounded-lg flex items-center justify-center">
                <Users className="w-32 h-32 text-primary" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Types */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Individuals & Families We Serve</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We partner with individuals and families at every stage of life to build and preserve wealth.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            <Card>
              <CardHeader>
                <TrendingUp className="w-8 h-8 text-primary mb-2" />
                <CardTitle>High Net Worth Individuals</CardTitle>
                <CardDescription>
                  Affluent individuals with complex financial needs and significant assets to manage.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Heart className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Growing Families</CardTitle>
                <CardDescription>
                  Families planning for children's education, home purchases, and long-term security.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <PiggyBank className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Pre-Retirees</CardTitle>
                <CardDescription>
                  Individuals approaching retirement who need strategic planning for their golden years.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Briefcase className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Business Owners</CardTitle>
                <CardDescription>
                  Entrepreneurs balancing business and personal financial goals.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Award className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Executives & Professionals</CardTitle>
                <CardDescription>
                  High-earning professionals with stock options, bonuses, and complex compensation.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Shield className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Retirees</CardTitle>
                <CardDescription>
                  Individuals in retirement focused on income generation and wealth preservation.
                </CardDescription>
              </CardHeader>
            </Card>

          </div>
        </div>
      </section>

      {/* Personal Financial Services */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Personal Financial Services</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive financial services tailored to your personal and family goals.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Investment Management</h3>
                  <p className="text-muted-foreground">
                    Personalized investment strategies aligned with your risk tolerance, 
                    time horizon, and financial objectives.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <PiggyBank className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Retirement Planning</h3>
                  <p className="text-muted-foreground">
                    Comprehensive retirement strategies including 401(k) optimization, 
                    IRA planning, and Social Security maximization.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Insurance Planning</h3>
                  <p className="text-muted-foreground">
                    Risk assessment and insurance planning to protect your family's 
                    financial security and lifestyle.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Heart className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Estate Planning</h3>
                  <p className="text-muted-foreground">
                    Strategic estate planning to minimize taxes and ensure smooth 
                    wealth transfer to future generations.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Home className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Education Funding</h3>
                  <p className="text-muted-foreground">
                    529 plans, education savings accounts, and funding strategies 
                    for children's educational goals.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Briefcase className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Tax Strategy</h3>
                  <p className="text-muted-foreground">
                    Comprehensive tax planning to minimize liabilities and 
                    maximize after-tax wealth accumulation.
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
                Build Your Family's Financial Legacy
              </h2>
              <p className="text-xl opacity-90">
                Take control of your financial future with personalized planning and expert guidance. 
                Let's create a roadmap to achieve your family's dreams and goals.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" variant="secondary" className="text-lg px-8 py-6" asChild>
                  <Link href="/clients">View All Client Types</Link>
                </Button>
                <Button size="lg" className="text-lg px-8 py-6 bg-white text-primary hover:bg-white/90" asChild>
                  <Link href="/contact">Start Your Financial Plan</Link>
                </Button>
              </div>
            </div>
            
            <div>
              <LeadForm 
                title="Personal Financial Consultation"
                description="Tell us about your financial goals and let's create your personalized plan."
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