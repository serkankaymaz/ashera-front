"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "What does Ashera do?",
    answer:
      "Ashera is an AI copilot for GTM operations. It joins your meetings, provides real-time intelligence to reps, generates structured post-call reports, and automatically syncs outputs to your CRM, Jira, Slack, and other tools.",
  },
  {
    question: "How does it work with meetings?",
    answer:
      "Ashera integrates with Google Meet and Zoom. Before calls, it generates prep plans. During calls, it provides real-time briefs about objections, decision makers, and next steps. After calls, it creates structured reports and syncs them to your tools.",
  },
  {
    question: "Which tools can it connect to?",
    answer:
      "Ashera connects to Google Calendar, Google Meet, Zoom, Slack, HubSpot, Salesforce, Notion, Airtable, Asana, Trello, and Jira. We're adding more integrations regularly.",
  },
  {
    question: "Can I connect only specific tools?",
    answer:
      "Yes. You choose which integrations to enable. Ashera will only sync outputs to the tools you've connected. You can add or remove integrations at any time.",
  },
  {
    question: "How does Slack query work?",
    answer:
      "You can @mention Ashera in Slack and ask natural language questions about your deals, calls, or accounts. Ashera synthesizes information from all your connected tools and call history to provide accurate, sourced answers.",
  },
  {
    question: "Do you update CRM and Jira automatically?",
    answer:
      "Yes. After each call, Ashera extracts structured data and automatically updates your CRM fields (stage, next steps, contacts) and creates Jira tickets (epics, tasks, acceptance criteria) based on the call content.",
  },
  {
    question: "Is there a free trial?",
    answer:
      "Yes. All plans include a 7-day free trial. No credit card required to start. You can upgrade, downgrade, or cancel at any time.",
  },
  {
    question: "How do you handle privacy and security?",
    answer:
      "We take security seriously. All data is encrypted in transit and at rest. We're SOC 2 Type II compliant. Meeting recordings are processed securely and you control data retention. Enterprise plans include additional security features.",
  },
]

export function FAQ() {
  return (
    <section id="faq" className="py-32 px-6 bg-secondary/30">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Frequently asked questions
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to know about Ashera
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={faq.question}
              value={`item-${index}`}
              className="bg-white rounded-xl px-6 border-none shadow-sm"
            >
              <AccordionTrigger className="text-left font-semibold hover:no-underline py-6">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
