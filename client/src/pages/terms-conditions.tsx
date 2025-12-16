import { motion } from "framer-motion";
import { Container } from "@/components/layout/system/Container";
import { Section } from "@/components/layout/system/Section";

export default function TermsConditions() {
  return (
    <>
      {/* Hero Section */}
      <div className="relative h-[60vh] w-full overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/attached_assets/Rumours-Fullscreen-Room-Overlooking-Sea_1764323736695.jpg')" }}
        >
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        <div className="relative h-full container-large padding-global flex flex-col justify-center items-center text-center z-10 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="heading-style-h1 text-white mb-6">Terms & Conditions</h1>
            <div className="w-24 h-1 bg-white/30 mx-auto" />
          </motion.div>
        </div>
      </div>

      {/* Content Section */}
      <Section className="bg-background">
        <Container size="small">
          <motion.div 
            className="prose prose-lg prose-headings:font-serif prose-headings:font-normal prose-p:text-muted-foreground max-w-none"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-8 text-base md:text-lg leading-relaxed font-light text-deep-teal/80">
              
              <div className="space-y-4">
                <h3 className="text-2xl font-serif text-deep-teal mb-4">General Policy</h3>
                <ul className="list-disc pl-5 space-y-2 marker:text-sand">
                  <li>Standard rate includes 2 people per villa with extra guests rate of $150 per person per night. ($100 per night for 5th guest)</li>
                  <li>Maximum occupancy of five persons in each villa, with fifth person on a daybed/foldout bed in the living area.</li>
                  <li>We do not accept persons less than 15 years of age in our Platinum, Rumours Beachfront or Beachside villas unless the whole facility is block booked. Children of all ages are accepted in our sister site: “Reflections villas”.</li>
                  <li>Minimum stay requirement is three nights.</li>
                  <li>We accept Visa and MasterCard.</li>
                  <li>A 20% deposit of the total accommodation value is required to confirm reservations.</li>
                  <li>Check in time is 2pm and check out time is 11am so if you require transfers outside these hours you may like to consider adding early check in or late check out to your booking.</li>
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="text-2xl font-serif text-deep-teal mb-4">Check-in/Check-out Times*</h3>
                <p>Normal Check In: 2:00 pm</p>
                <p>Normal Check Out: 11:00 am</p>
              </div>

              <div className="space-y-4">
                <h3 className="text-2xl font-serif text-deep-teal mb-4">Payment Policy</h3>
                <p>Check-in: full reservation cost due.</p>
              </div>

              <div className="p-6 bg-sand/10 border border-sand/20 rounded-lg space-y-4">
                <h3 className="text-2xl font-serif text-deep-teal mb-4">FOR ALL DIRECT BOOKINGS</h3>
                <p className="italic text-sm">(made via the Rumours website, phone +682 77391, or email).</p>
                
                <h4 className="font-serif text-xl text-deep-teal mt-6 mb-2">Cancellation Policy</h4>
                <ul className="list-disc pl-5 space-y-2 marker:text-sand">
                  <li>Reservations cancelled outside 30 days of arrival date: full refund of any monies paid.</li>
                  <li>Reservations cancelled between 30 and 8 days prior to arrival: 2 nights accommodation due.</li>
                  <li>Reservations cancelled inside one week of arrival date: full reservation cost due.</li>
                  <li>No Show or reduced length stay at, or after, check-in: full reservation cost due.</li>
                  <li>Refunds may be subject to a 3% Credit Card fee.</li>
                </ul>
              </div>

            </div>
          </motion.div>
        </Container>
      </Section>
    </>
  );
}
