import Footer4Col from "@/components/mvpblocks/footer-4col";
import SectionContactConsul from "@/components/contact-consul/section-contact-consul";
import SectionGalerie from "@/components/galerie/section-galerie";

export default function Home() {
    return (
        <div>
            <SectionGalerie/>
            <SectionContactConsul/>
            <Footer4Col/>
        </div>
    );
}
