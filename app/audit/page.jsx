import AuditFormStepper from "@/components/audit/AuditFormStepper";
import AuditHeader from "@/components/audit/AuditHeader";
import VideoPlayer from "@/components/common/VideoPlayer";
import SectionWrapper from "@/components/audit/AuditSectionWrapper";
import SectionTitle from "@/components/audit/AuditSectionTitle";
import ImageGrid from "@/components/audit/AuditImageGrid";

const imageUrls = [
  "https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=800&q=80",
];

export const metadata = {
  title: "About Us | Triple Pixels Agency",
  description:
    "Learn more about Triple Pixels Agency, a leading digital marketing and creative agency based in Bali.",
};

export default function AuditPage() {
  return (
    <div className="bg-black text-white">
      <AuditHeader />

      <SectionWrapper className="pt-60 pb-60">
        <div className="row">
          <div className="col-12">
            <h1 className="fw-bold mb-0">
              the ecommerce coaching program that{" "}
              <span className="fst-italic">actually</span> works.
            </h1>
            <p className="fw-normal text-secondary fs-4">
              18 Shopify Awards ·{" "}
              <span className="text-success">$15M+ student revenue</span>
            </p>
            <p className="fw-normal text-secondary fs-4">
              Personal, data-driven coaching for founders who want product
              discovery, brand positioning & viral-content systems that scale.
            </p>
            <SectionTitle
              title="step 1. watch the 3-minute brief"
              subtitle='Watched this already? <span class="text-info">Go to Step 2 ↓</span>'
            />
          </div>
        </div>
        <VideoPlayer videoId="3w5iMGSHvsE" />
      </SectionWrapper>

      <SectionWrapper>
        <SectionTitle
          title="step 2. schedule your qualification call"
          subtitle="3-minute form · real-time calendar access · only 30 seats per month"
        />
        <AuditFormStepper />
      </SectionWrapper>

      <SectionWrapper className="pt-50 pb-60">
        <SectionTitle title="testimonials." />
        <ImageGrid images={imageUrls} />
        <div className="w-100 d-flex justify-content-center">
          <button className="btn btn-primary rounded-pill mx-auto mt-4 text-black fs-5 fw-bold">
            Qualify
          </button>
        </div>
      </SectionWrapper>
    </div>
  );
}
