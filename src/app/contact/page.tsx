import { type Metadata } from 'next';
import ContactPage from './ContactPage';

export const metadata: Metadata = { title: 'Contact' };

function Contact() {
    return (
        <main className="contact-page-main">
            <ContactPage />
        </main>
    );
}

export default Contact;
