export default function Footer() {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Raja Kirana Store. All rights reserved. / सर्वाधिकार सुरक्षित।</p>
      </div>
    </footer>
  );
}
