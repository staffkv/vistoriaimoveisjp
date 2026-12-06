import { ServiceLandingPage } from '@/components/service-landing-page';
import {
  createServiceMetadata,
  servicePages,
} from '@/lib/service-pages';

export const metadata = createServiceMetadata(servicePages.postWork);

export default function PostWorkInspectionPage() {
  return <ServiceLandingPage service={servicePages.postWork} />;
}
