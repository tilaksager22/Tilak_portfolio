import Navbar from "@/Components/navbar/Navbar";
import "./globals.css";
import '@fontsource/libre-baskerville';
import Footer from "@/Components/footer/Footer";




export const metadata = {
  title: "portfolio",
  description: "created by tilak sagarvanshi",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
          
        
       <div className= "container">
        <Navbar />
        {children}
         <Footer />
          </div>
          
      </body>
    </html>
  );
}
