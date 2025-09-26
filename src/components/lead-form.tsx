"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const API_ENDPOINT = 'https://script.google.com/macros/s/AKfycbzZT5fJ9B0i0nnW5U-TjnF4ZRyDXeLt4ZrMQ4w42-morC5hEQ3V71091M_12nFcn9di/exec'

interface LeadFormProps {
  title?: string
  description?: string
  className?: string
}

export function LeadForm({ 
  title = "Get Started Today", 
  description = "Fill out the form below and we'll get back to you within 24 hours.",
  className 
}: LeadFormProps) {
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    serviceInterest: "",
    message: ""
  })

  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [submitMessage, setSubmitMessage] = React.useState<{ type: 'success' | 'error', text: string } | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitMessage(null)

    // Basic validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim()) {
      setSubmitMessage({ type: 'error', text: 'Please fill in all required fields (Name, Email, and Phone).' })
      setIsSubmitting(false)
      return
    }

    const submissionData = {
      fullName: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      companyName: formData.company.trim(),
      serviceInterest: formData.serviceInterest,
      message: formData.message.trim()
    }

    try {
      const response = await fetch(API_ENDPOINT, {
        method: 'POST',
        mode: 'cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(submissionData)
      })
      
      const result = await response.json()

      if (result.status === 'success') {
        setSubmitMessage({ type: 'success', text: 'Thank you! Your request has been submitted successfully. We\'ll get back to you within 24 hours.' })
        // Reset the form
        setFormData({
          name: "",
          email: "",
          phone: "",
          company: "",
          serviceInterest: "",
          message: ""
        })
      } else {
        setSubmitMessage({ type: 'error', text: `Error: ${result.message || 'Something went wrong. Please try again.'}` })
      }
    } catch (error) {
      console.error('Submission failed:', error)
      setSubmitMessage({ type: 'error', text: 'An error occurred while submitting your request. Please try again.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
    // Clear any previous error messages when user starts typing
    if (submitMessage?.type === 'error') {
      setSubmitMessage(null)
    }
  }

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium">
              Full Name *
            </label>
            <Input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium">
              Email Address *
            </label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="phone" className="text-sm font-medium">
              Phone Number *
            </label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="company" className="text-sm font-medium">
              Company Name
            </label>
            <Input
              id="company"
              name="company"
              value={formData.company}
              onChange={handleChange}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="serviceInterest" className="text-sm font-medium">
              Service Interest
            </label>
            <select
              id="serviceInterest"
              name="serviceInterest"
              value={formData.serviceInterest}
              onChange={handleChange}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="">Select a service</option>
              <option value="financial-planning">Financial Planning & Analysis</option>
              <option value="accounting">Accounting & Bookkeeping</option>
              <option value="business-consulting">Business Consulting</option>
              <option value="tax-services">Tax Services</option>
              <option value="nonprofit-services">Nonprofit Services</option>
              <option value="small-business">Small Business Support</option>
              <option value="other">Other</option>
            </select>
          </div>
          
          <div className="space-y-2">
            <label htmlFor="message" className="text-sm font-medium">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              placeholder="Tell us about your project or how we can help..."
            />
          </div>
          
          {submitMessage && (
            <div className={`p-4 rounded-md text-sm ${
              submitMessage.type === 'success' 
                ? 'bg-green-50 text-green-800 border border-green-200' 
                : 'bg-red-50 text-red-800 border border-red-200'
            }`}>
              {submitMessage.text}
            </div>
          )}
          
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Submit Request'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}