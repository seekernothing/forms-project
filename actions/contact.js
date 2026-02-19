"use server";

import dbConnect from "@/lib/db";
import Contact from "@/models/contact";

export async function createContact(prevState, formData) {
  try {
    await dbConnect();

    const name = formData.get("name");
    const email = formData.get("email");
    const subject = formData.get("subject");
    const message = formData.get("message");

    if (!name || !email || !message) {
      return {
        success: false,
        data: "All fields required",
      };
    }

    const contact = await Contact.create({
      name: name.trim(),
      email: email.trim(),
      subject: subject?.trim(),
      message: message.trim(),
    });

    return {
      success: true,
      data: contact._id.toString(),
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      data: "something went wrong",
    };
  }
}
