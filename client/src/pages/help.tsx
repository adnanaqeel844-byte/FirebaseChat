import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { HelpCircle, FileText, MessageCircle, Mail } from "lucide-react";

export default function HelpCenterPage() {
  const resources = [
    { 
      icon: FileText, 
      title: "Documentation", 
      description: "Comprehensive guides and API references" 
    },
    { 
      icon: MessageCircle, 
      title: "Community Forum", 
      description: "Connect with other publishers" 
    },
    { 
      icon: Mail, 
      title: "Contact Support", 
      description: "Get help from our team" 
    },
  ];

  const faqs = [
    {
      question: "How do I integrate ad units on my website?",
      answer: "Copy the integration code from your ad unit and paste it into your website's HTML where you want the ad to appear."
    },
    {
      question: "When will I receive my payments?",
      answer: "Payments are processed on the 15th of each month for the previous month's earnings, provided you meet the minimum threshold."
    },
    {
      question: "How is eCPM calculated?",
      answer: "eCPM (effective Cost Per Mille) is calculated as: (Total Earnings / Total Impressions) × 1000"
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-extrabold text-foreground mb-2 flex items-center" data-testid="heading-help">
          <HelpCircle className="mr-3 text-primary w-8 h-8" /> Help Center
        </h2>
        <p className="text-lg text-muted-foreground">Find answers and get support.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {resources.map((resource, index) => {
          const Icon = resource.icon;
          return (
            <Card key={index} className="p-6 text-center hover-elevate cursor-pointer" data-testid={`card-resource-${index}`}>
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-foreground mb-2">{resource.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{resource.description}</p>
              <Button variant="outline" size="sm">Learn More</Button>
            </Card>
          );
        })}
      </div>

      <Card className="p-6">
        <h3 className="text-xl font-bold text-foreground mb-4">Frequently Asked Questions</h3>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b pb-4 last:border-b-0">
              <h4 className="font-semibold text-foreground mb-2">{faq.question}</h4>
              <p className="text-sm text-muted-foreground">{faq.answer}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
