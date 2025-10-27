export default function Footer() {
  return (
    <footer className="border-t bg-muted/40">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4">Bornfidis Digital Studio</h3>
            <p className="text-sm text-muted-foreground">
              Empowering service-based entrepreneurs with professional tools and templates.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/" className="text-muted-foreground hover:text-primary">Home</a></li>
              <li><a href="/products" className="text-muted-foreground hover:text-primary">Products</a></li>
              <li><a href="/about" className="text-muted-foreground hover:text-primary">About</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <p className="text-sm text-muted-foreground">
              Email: hello@bornfidis.com
            </p>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Bornfidis Digital Studio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

