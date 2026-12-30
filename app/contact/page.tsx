"use client";

import { useState } from "react";
import { businessAddress } from "@/data/business-address";
import { company } from "@/data/company";
import { PageHero } from "@/components/ui/page-layout";
import { Container } from "@/components/ui/container";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Mail, MapPin, CheckCircle } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHero
        title="Contact Us"
        description="Questions about an order or a product? Write to us — we typically reply within one business day."
        breadcrumbs={[{ label: "Contact Us" }]}
      />

      <Container className="pb-16">
        <div className="grid gap-12 py-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl">Get in Touch</h2>
            <p className="mt-2 text-muted-foreground">
              For order-related inquiries, please include your order number.
            </p>

            <div className="mt-8 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-muted">
                  <Mail className="h-4 w-4 text-accent" />
                </div>
                <div>
                  <p className="font-medium">Email</p>
                  <a href={`mailto:${company.email}`} className="text-sm text-muted-foreground hover:text-accent">
                    {company.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-muted">
                  <MapPin className="h-4 w-4 text-accent" />
                </div>
                <div>
                  <p className="font-medium">Address</p>
                  <p className="text-sm text-muted-foreground">
                    {company.name}
                    <br />
                    {businessAddress.street}
                    <br />
                    {businessAddress.city}, {businessAddress.state} {businessAddress.zip}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="border border-border bg-card p-6 md:p-8">
            <h2 className="font-display text-2xl">Send a Message</h2>

            {submitted ? (
              <div className="mt-6 flex flex-col items-center py-8 text-center">
                <CheckCircle className="h-12 w-12 text-accent" />
                <p className="mt-4 text-lg font-medium">Message Sent</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Thank you for reaching out. We’ll get back to you within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" required className="mt-1.5 rounded-none" placeholder="Your name" />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" required className="mt-1.5 rounded-none" placeholder="your@email.com" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" required className="mt-1.5 rounded-none" placeholder="How can we help?" />
                </div>
                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" required className="mt-1.5 rounded-none" placeholder="Tell us more..." rows={5} />
                </div>
                <Button type="submit" size="lg" className="w-full rounded-none sm:w-auto">
                  Send Message
                </Button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </>
  );
}
