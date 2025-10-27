import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Heart, Lightbulb } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero */}
        <section className="py-16 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">About Bornfidis Digital Studio</h1>
              <p className="text-xl text-muted-foreground">
                Empowering service-based entrepreneurs with professional tools and templates
              </p>
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="py-16">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                <Card>
                  <CardContent className="pt-6 text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4">
                      <Target className="h-6 w-6" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">Our Mission</h3>
                    <p className="text-sm text-muted-foreground">
                      To provide affordable, professional business tools that help entrepreneurs succeed.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6 text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4">
                      <Heart className="h-6 w-6" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">Our Values</h3>
                    <p className="text-sm text-muted-foreground">
                      Quality, accessibility, and empowerment for small business owners everywhere.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6 text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4">
                      <Lightbulb className="h-6 w-6" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">Our Vision</h3>
                    <p className="text-sm text-muted-foreground">
                      A world where every entrepreneur has access to professional business resources.
                    </p>
                  </CardContent>
                </Card>
              </div>

              <div className="prose prose-lg max-w-none">
                <h2 className="text-3xl font-bold mb-4">Our Story</h2>
                <p className="text-muted-foreground mb-4">
                  Bornfidis Digital Studio was created out of a simple observation: service-based entrepreneurs 
                  spend too much time creating business documents from scratch when they should be focusing on 
                  growing their businesses.
                </p>
                <p className="text-muted-foreground mb-4">
                  We saw cleaning professionals, chefs, and farmers struggling with the administrative side of 
                  their businesses—not because they lacked skill, but because they lacked the right tools. That's 
                  why we created our professional toolkit collection.
                </p>
                <p className="text-muted-foreground mb-4">
                  Each toolkit is carefully designed by professionals who understand the unique needs of different 
                  service industries. We've done the hard work of creating comprehensive, professional templates 
                  so you can focus on what you do best—serving your clients and growing your business.
                </p>

                <h2 className="text-3xl font-bold mb-4 mt-12">Why Choose Our Toolkits?</h2>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">✓</span>
                    <span><strong>Industry-Specific:</strong> Each toolkit is tailored to the unique needs of your business type</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">✓</span>
                    <span><strong>Professional Design:</strong> Look polished and credible from day one</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">✓</span>
                    <span><strong>Ready to Use:</strong> No complicated setup—download and start using immediately</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">✓</span>
                    <span><strong>Affordable:</strong> Professional tools at prices that make sense for small businesses</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">✓</span>
                    <span><strong>Comprehensive:</strong> Everything you need in one complete package</span>
                  </li>
                </ul>

                <h2 className="text-3xl font-bold mb-4 mt-12">Join Our Community</h2>
                <p className="text-muted-foreground mb-4">
                  When you purchase a Bornfidis toolkit, you're joining a community of entrepreneurs who are 
                  building professional, successful businesses. We're here to support you every step of the way.
                </p>
                <p className="text-muted-foreground">
                  Have questions? Need support? Want to share your success story? We'd love to hear from you at 
                  <a href="mailto:hello@bornfidis.com" className="text-primary hover:underline ml-1">
                    hello@bornfidis.com
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

