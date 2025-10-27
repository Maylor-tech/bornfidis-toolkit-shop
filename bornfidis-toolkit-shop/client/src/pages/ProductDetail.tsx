import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { products } from "@/data/products";
import { useRoute } from "wouter";
import { CheckCircle2, Download, FileText, ShoppingCart } from "lucide-react";
import NotFound from "./NotFound";

export default function ProductDetail() {
  const [, params] = useRoute("/product/:id");
  const product = products.find(p => p.id === params?.id);

  if (!product) {
    return <NotFound />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Product Hero */}
        <section className="py-12 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Product Image */}
              <div className="order-2 lg:order-1">
                <div className="aspect-square rounded-lg overflow-hidden bg-gradient-to-br from-muted to-muted/50 shadow-2xl">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Product Info */}
              <div className="order-1 lg:order-2">
                <Badge className="mb-4" style={{ backgroundColor: product.color.primary }}>
                  {product.pages} Professional Templates
                </Badge>
                <h1 className="text-4xl md:text-5xl font-bold mb-4">{product.name}</h1>
                <p className="text-xl text-muted-foreground mb-6">{product.tagline}</p>
                <p className="text-lg mb-6">{product.description}</p>

                {/* Pricing */}
                <div className="bg-card border rounded-lg p-6 mb-6">
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="text-4xl font-bold">${product.launchPrice}</span>
                    <span className="text-2xl text-muted-foreground line-through">${product.price}</span>
                    <Badge variant="secondary" className="text-base">
                      Save ${product.price - product.launchPrice}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    🎉 Limited time launch pricing - Regular price ${product.price}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button size="lg" className="flex-1" style={{ backgroundColor: product.color.primary }}>
                      <ShoppingCart className="mr-2 h-5 w-5" />
                      Add to Cart
                    </Button>
                    <Button size="lg" variant="outline" className="flex-1">
                      Buy Now
                    </Button>
                  </div>
                </div>

                {/* Quick Features */}
                <div className="space-y-2">
                  <div className="flex items-center text-sm">
                    <Download className="h-4 w-4 text-primary mr-2" />
                    <span>Instant digital download</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <FileText className="h-4 w-4 text-primary mr-2" />
                    <span>Print-ready PDF format</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary mr-2" />
                    <span>Fillable templates included</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What's Included */}
        <section className="py-16">
          <div className="container">
            <h2 className="text-3xl font-bold mb-8 text-center">What's Included in This Toolkit</h2>
            <div className="max-w-4xl mx-auto">
              <Card>
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {product.features.map((feature, index) => (
                      <div key={index} className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Target Audience */}
        <section className="py-16 bg-muted/40">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-4">Perfect For</h2>
              <p className="text-xl text-muted-foreground mb-8">{product.targetAudience}</p>
              <div className="bg-card border rounded-lg p-8">
                <h3 className="text-2xl font-semibold mb-4">Why You'll Love This Toolkit</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                  <div>
                    <h4 className="font-semibold mb-2">Save Time</h4>
                    <p className="text-sm text-muted-foreground">
                      No need to create forms from scratch. Everything is ready to use.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Look Professional</h4>
                    <p className="text-sm text-muted-foreground">
                      Impress clients with polished, well-designed documents.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Stay Organized</h4>
                    <p className="text-sm text-muted-foreground">
                      Keep your business running smoothly with comprehensive tools.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center bg-primary text-primary-foreground rounded-lg p-12">
              <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
              <p className="text-lg mb-8 opacity-90">
                Download your toolkit now and start building your professional business today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" className="bg-secondary hover:bg-secondary/90">
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  Add to Cart - ${product.launchPrice}
                </Button>
                <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10">
                  Buy Now
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

