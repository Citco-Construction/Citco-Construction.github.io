import type { Metadata } from "next";
import { Breadcrumbs } from "@/app/breadcrumbs";
import { ProjectGrid } from "@/app/project-grid";
import { commercialProjects, residentialProjects } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";
import { pageBreadcrumbItems, pageBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = pageMetadata({
  title: "Completed Projects in Coral Gables and Miami",
  description:
    "Residential additions, renovations, kitchens, and bathrooms, plus select commercial projects, built by Citco Construction, a general contractor serving Coral Gables and Miami-Dade, FL.",
  path: "/projects",
  locale: "en",
});

export default function ProjectsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint: JSON-LD injection is the standard pattern for structured data
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pageBreadcrumbSchema("projects", "/projects", "en")),
        }}
      />
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs items={pageBreadcrumbItems("projects", "/projects", "en")} />
          <span className="eyebrow">Selected Work</span>
          <h1>Projects across Coral Gables and Miami-Dade.</h1>
          <p>
            A sample of the jobs Citco Construction, a Miami-Dade general contractor, has built.
          </p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">What We Build</span>
            <h2>Residential additions, renovations, kitchens, and baths.</h2>
            <p>
              Our practice centers on residential construction: additions, major renovations, and
              full kitchen and bathroom remodels for homeowners who expect a disciplined process
              behind their own home.
            </p>
          </div>

          <div className="services-grid">
            <div className="service-card service-primary">
              <h3>Additions &amp; Major Renovations</h3>
              <p>
                End-to-end delivery for homeowners expanding or overhauling their living space, from
                permitting through final walkthrough.
              </p>
              <ul>
                <li>Room &amp; Second-Story Additions</li>
                <li>Whole-Home Renovations</li>
                <li>Structural &amp; Layout Changes</li>
              </ul>
            </div>
            <div className="service-card">
              <h3>Kitchens &amp; Bathrooms</h3>
              <p>Full remodels for the rooms that matter most, built around how you live.</p>
              <ul>
                <li>Custom Kitchen Remodels</li>
                <li>Primary &amp; Guest Bathrooms</li>
                <li>Cabinetry, Fixtures &amp; Finishes</li>
              </ul>
            </div>
            <div className="service-card">
              <h3>Pre-Construction &amp; Consulting</h3>
              <p>
                Budgeting, scheduling, and permitting guidance before the first wall comes down.
              </p>
              <ul>
                <li>Feasibility &amp; Estimating</li>
                <li>Permit Expediting</li>
                <li>Vendor &amp; Trade Management</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="gallery">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Residential Gallery</span>
            <h2>Residential work</h2>
          </div>
          <ProjectGrid projects={residentialProjects} locale="en" />
        </div>
      </section>

      {commercialProjects.length > 0 && (
        <section id="commercial">
          <div className="wrap">
            <div className="sec-head">
              <span className="eyebrow">Commercial Gallery</span>
              <h2>Commercial work</h2>
              <p>
                In addition to residential construction, Citco Construction takes on select
                commercial projects across Miami-Dade.
              </p>
            </div>
            <ProjectGrid projects={commercialProjects} locale="en" />
          </div>
        </section>
      )}
    </>
  );
}
