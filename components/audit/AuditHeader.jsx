"use client";
import Image from "next/image";
import Link from "next/link";

export default function AuditHeader() {
  return (
    <div className="bg-black border-bottom border-secondary w-100 ">
      <div
        className="container d-flex justify-content-center align-items-center"
        style={{ height: "72px" }}
      >
        <Link
          href="/"
          className="d-block position-relative"
          style={{ width: "830px" }}
        >
          <div
            className="position-relative"
            style={{
              aspectRatio: "16/9",
              width: "120px",
            }}
          >
            <Image
              src="/assets/images/triple-pixels/logo/logo-white-fix-cropped.png"
              alt="Your Company Logo"
              fill
              style={{ objectFit: "contain" }}
            />
          </div>
        </Link>
      </div>
    </div>
  );
}
