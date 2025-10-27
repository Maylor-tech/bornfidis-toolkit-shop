import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { products } from "@/data/products";
import { Link } from "wouter";
import { CheckCircle2 } from "lucide-react";

export default function Products() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Page Header */}
        <section className="py-16 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
                Professional Business Toolkits
              </h1>
              <p className="text-lg text-muted-foreground">
                Each toolkit includes 15 professionally designed templates and worksheets. 
                Download instantly and start using today.
              </p>
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-16">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <Card key={product.id} className="overflow-hidden hover:shadow-xl transition-shadow flex flex-col">
                  <div className="aspect-square overflow-hidden bg-gradient-to-br from-muted to-muted/50">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl">{product.name}</CardTitle>
                    <CardDescription className="text-sm">{product.targetAudience}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <p className="text-sm text-muted-foreground mb-4">{product.description}</p>
                    
                    <div className="flex items-baseline gap-2 mb-6">
                      <span className="text-3xl font-bold">${product.launchPrice}</span>
                      <span className="text-lg text-muted-foreground line-through">${product.price}</span>
                      <Badge variant="secondary" className="ml-auto">Save ${product.price - product.launchPrice}</Badge>
                    </div>

                    <div className="space-y-2">
                      <p className="text-sm font-semibold">What's Included:</p>
                      <ul className="space-y-1.5">
                        {product.features.slice(0, 5).map((feature, index) => (
                          <li key={index} className="flex items-start text-sm">
                            <CheckCircle2 className="h-4 w-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                        <li className="text-sm font-medium text-primary ml-6">
                          + {product.features.length - 5} more templates
                        </li>
                      </ul>
                    </div>
                  </CardContent>
                  <CardFooter className="flex flex-col gap-2">
                    <Link href={`/product/${product.id}`} className="w-full">
                      <Button className="w-full" style={{ backgroundColor: product.color.primary }}>
                        View Full Details
                      </Button>
                    </Link>
                    <Button variant="outline" className="w-full">
                      Add to Cart - ${product.launchPrice}
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Section */}
        <section className="py-16 bg-muted/40">
          <div className="container">
            <h2 className="text-3xl font-bold text-center mb-12">Why Choose Our Toolkits?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="font-semibold mb-2">Instant Download</h3>
                <p className="text-sm text-muted-foreground">
                  Get immediate access after purchase. No waiting.
                </p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="font-semibold mb-2">Print-Friendly</h3>
                <p className="text-sm text-muted-foreground">
                  Designed to look great in color or black & white.
                </p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="font-semibold mb-2">Fillable Templates</h3>
                <p className="text-sm text-muted-foreground">
                  Easy-to-use forms with clear spaces for your information.
                </p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="font-semibold mb-2">Professional Quality</h3>
                <p className="text-sm text-muted-foreground">
                  Designed by professionals for professionals.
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

