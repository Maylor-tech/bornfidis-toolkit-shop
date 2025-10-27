import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { products } from "@/data/products";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2, Star } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-32 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <Badge className="mb-4 bg-secondary text-secondary-foreground hover:bg-secondary/90">
                Digital Business Tools
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
                Professional Toolkits for
                <span className="text-primary"> Service-Based Entrepreneurs</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8">
                Launch and grow your business with ready-to-use templates, worksheets, and professional tools. 
                Everything you need to get organized, professional, and profitable.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/products">
                  <Button size="lg" className="bg-primary hover:bg-primary/90">
                    Browse Toolkits <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Button size="lg" variant="outline">
                  Learn More
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-muted/40">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Ready to Use</h3>
                <p className="text-muted-foreground text-sm">
                  Download and start using immediately. No setup required.
                </p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Print & Fill</h3>
                <p className="text-muted-foreground text-sm">
                  Designed for easy printing and filling. Works in color or black & white.
                </p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Professional Design</h3>
                <p className="text-muted-foreground text-sm">
                  Clean, modern templates that make your business look polished.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Products Showcase */}
        <section className="py-20">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Business Toolkits</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Choose the perfect toolkit for your business. Each includes 15 professional templates and worksheets.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {products.map((product) => (
                <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-square overflow-hidden bg-gradient-to-br from-muted to-muted/50">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl">{product.name}</CardTitle>
                    <CardDescription>{product.tagline}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-baseline gap-2 mb-4">
                      <span className="text-3xl font-bold">${product.launchPrice}</span>
                      <span className="text-lg text-muted-foreground line-through">${product.price}</span>
                      <Badge variant="secondary" className="ml-auto">Launch Price</Badge>
                    </div>
                    <ul className="space-y-2">
                      {product.features.slice(0, 4).map((feature, index) => (
                        <li key={index} className="flex items-start text-sm">
                          <CheckCircle2 className="h-4 w-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                      <li className="text-sm text-muted-foreground">
                        + {product.features.length - 4} more templates
                      </li>
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Link href={`/product/${product.id}`} className="w-full">
                      <Button className="w-full" style={{ backgroundColor: product.color.primary }}>
                        View Details
                      </Button>
                    </Link>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 bg-muted/40">
          <div className="container">
            <h2 className="text-3xl font-bold text-center mb-12">What Entrepreneurs Say</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  name: "Sarah M.",
                  business: "Cleaning Business Owner",
                  text: "These templates saved me so much time! Everything I needed to look professional from day one."
                },
                {
                  name: "Chef Marcus",
                  business: "Private Chef",
                  text: "The event planning checklist alone is worth the price. Game-changer for my catering business."
                },
                {
                  name: "Lisa K.",
                  business: "Urban Farmer",
                  text: "Finally, business tools designed specifically for small farmers. Absolutely love it!"
                }
              ].map((testimonial, index) => (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
                      ))}
                    </div>
                    <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                    <CardDescription>{testimonial.business}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm">{testimonial.text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Transform Your Business?
            </h2>
            <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
              Join hundreds of entrepreneurs who have streamlined their business operations with our professional toolkits.
            </p>
            <Link href="/products">
              <Button size="lg" variant="secondary" className="bg-secondary hover:bg-secondary/90">
                Get Started Today <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

