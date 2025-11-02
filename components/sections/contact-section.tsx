"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Mail, Phone, MapPin, Send } from "lucide-react"

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  projectType: z.string({
    required_error: "Please select a project type.",
  }),
  message: z.string().min(10, {
    message: "Message must be at least 10 characters.",
  }),
})

type FormValues = z.infer<typeof formSchema>

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      projectType: "",
      message: "",
    },
  })

  async function onSubmit(values: FormValues) {
    setIsSubmitting(true)
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000))
    console.log(values)
    setIsSubmitting(false)
    form.reset()
  }

  return (
    <section id="contact" className="bg-[#f7f7f7] py-16">
      <div className="container mx-auto px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-5xl font-bold leading-tight text-[#231e2d]">
            Get in Touch
          </h2>
          <p className="text-base md:text-lg leading-relaxed text-[#666666] max-w-2xl mx-auto">
            Ready to start your project? Contact us today and let us discuss how we can help your business grow.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          <div className="lg:col-span-2">
            <Card className="border border-[#e0e0e0] shadow-sm">
              <CardHeader className="p-8">
                <CardTitle className="text-2xl">Send us a message</CardTitle>
                <CardDescription className="text-base">
                  Fill out the form below and we will get back to you within 24 hours.
                </CardDescription>
              </CardHeader>
            <CardContent className="p-8 pt-0">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="John Doe"
                            {...field}
                            aria-label="Full name input"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="john@example.com"
                            {...field}
                            aria-label="Email address input"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="projectType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Project Type</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger aria-label="Select project type">
                              <SelectValue placeholder="Select a project type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="website">New Website</SelectItem>
                            <SelectItem value="redesign">Website Redesign</SelectItem>
                            <SelectItem value="ecommerce">E-Commerce Solution</SelectItem>
                            <SelectItem value="webapp">Web Application</SelectItem>
                            <SelectItem value="maintenance">Website Maintenance</SelectItem>
                            <SelectItem value="consulting">IT Consulting</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Tell us about your project..."
                            className="min-h-[120px]"
                            {...field}
                            aria-label="Message textarea"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    className="w-full gap-2"
                    disabled={isSubmitting}
                    aria-label="Submit contact form"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
          </div>

          <div className="space-y-6">
          <Card className="border border-[#e0e0e0] shadow-sm">
            <CardHeader className="p-8">
              <CardTitle className="text-xl">Contact Information</CardTitle>
              <CardDescription className="text-base">
                You can also reach us directly through these channels.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 p-8 pt-0">
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-[#ff871e] mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#231e2d]">Email</p>
                  <a
                    href="mailto:hello@localstudios.ch"
                    className="text-sm text-[#666666] hover:text-[#ff871e] transition-colors"
                    aria-label="Send email to hello@localstudios.ch"
                  >
                    hello@localstudios.ch
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-[#ff871e] mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#231e2d]">Phone</p>
                  <a
                    href="tel:+41445551234"
                    className="text-sm text-[#666666] hover:text-[#ff871e] transition-colors"
                    aria-label="Call us at +41 44 555 12 34"
                  >
                    +41 44 555 12 34
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[#ff871e] mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#231e2d]">Office</p>
                  <p className="text-sm text-[#666666]">
                    Bahnhofstrasse 123<br />
                    8001 Zürich<br />
                    Switzerland
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border border-[#e0e0e0] shadow-sm">
            <CardHeader className="p-8">
              <CardTitle className="text-xl">Office Hours</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm p-8 pt-0">
              <div className="flex justify-between">
                <span className="text-[#666666]">Monday - Friday</span>
                <span className="font-semibold text-[#231e2d]">9:00 - 18:00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#666666]">Saturday</span>
                <span className="font-semibold text-[#231e2d]">By appointment</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#666666]">Sunday</span>
                <span className="font-semibold text-[#231e2d]">Closed</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      </div>
    </section>
  )
}
