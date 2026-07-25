import { ConnectDB } from './config/db';
import Subscriber from './models/subscriber';

/** Every email in the manually-managed subscriber list (bulk-uploaded or added one at a time). */
export async function getSubscriberEmails() {
  await ConnectDB();
  const docs = await Subscriber.find({}, 'email').lean();
  return docs.map((d) => d.email);
}
