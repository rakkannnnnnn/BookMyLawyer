import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Lawyer from '@/models/Lawyer';

const categories = [
  'Family Lawyer', 'Criminal Lawyer', 'Civil Lawyer', 'Property Lawyer', 
  'Divorce Lawyer', 'Consumer Lawyer', 'Vehicle/Traffic Lawyer', 
  'Corporate Lawyer', 'Startup Lawyer', 'Cyber Crime Lawyer', 
  'Tax Lawyer', 'Real Estate Lawyer', 'Insurance Lawyer', 
  'Immigration Lawyer', 'Employment Lawyer', 'Legal Notices', 
  'Company Law Matters', 'Supreme Court Lawyer', 'High Court Lawyer'
];

const cities = [
  { name: 'Delhi', state: 'Delhi', lat: 28.6139, lng: 77.2090 },
  { name: 'Mumbai', state: 'Maharashtra', lat: 19.0760, lng: 72.8777 },
  { name: 'Bangalore', state: 'Karnataka', lat: 12.9716, lng: 77.5946 },
  { name: 'Chennai', state: 'Tamil Nadu', lat: 13.0827, lng: 80.2707 },
  { name: 'Kolkata', state: 'West Bengal', lat: 22.5726, lng: 88.3639 },
  { name: 'Hyderabad', state: 'Telangana', lat: 17.3850, lng: 78.4867 },
  { name: 'Pune', state: 'Maharashtra', lat: 18.5204, lng: 73.8567 },
  { name: 'Ahmedabad', state: 'Gujarat', lat: 23.0225, lng: 72.5714 },
  { name: 'Jaipur', state: 'Rajasthan', lat: 26.9124, lng: 75.7873 },
  { name: 'Lucknow', state: 'Uttar Pradesh', lat: 26.8467, lng: 80.9462 }
];

const names = [
  'Aditya Sharma', 'Priya Patel', 'Rajesh Kumar', 'Sneha Gupta', 'Vikram Singh',
  'Ananya Reddy', 'Arjun Malhotra', 'Ishita Verma', 'Karan Johar', 'Meera Iyer',
  'Rahul Deshmukh', 'Sanjana Rao', 'Amitabh Bachchan', 'Deepika Padukone', 'Ranbir Kapoor',
  'Sushmita Sen', 'Abhishek Jain', 'Kavita Joshi', 'Rohan Mehta', 'Pooja Hegde'
];

export async function GET() {
  try {
    await dbConnect();
    
    // Clear existing lawyers
    await Lawyer.deleteMany({});
    
    const lawyers = [];
    
    for (let i = 0; i < 110; i++) {
      const city = cities[Math.floor(Math.random() * cities.length)];
      const name = names[Math.floor(Math.random() * names.length)] + ' ' + (i + 1);
      const practiceAreaCount = Math.floor(Math.random() * 3) + 1;
      const selectedCategories = [];
      for (let j = 0; j < practiceAreaCount; j++) {
        selectedCategories.push(categories[Math.floor(Math.random() * categories.length)]);
      }
      
      lawyers.push({
        name,
        email: `lawyer${i + 1}@example.com`,
        photo: `https://i.pravatar.cc/150?u=${i + 1}`,
        practiceAreas: [...new Set(selectedCategories)],
        experience: Math.floor(Math.random() * 25) + 3,
        consultationFee: Math.floor(Math.random() * 4000) + 500,
        languages: ['English', 'Hindi', Math.random() > 0.5 ? 'Regional' : 'Marathi'],
        rating: (Math.random() * 1.5 + 3.5).toFixed(1),
        reviewsCount: Math.floor(Math.random() * 200) + 10,
        verified: Math.random() > 0.2,
        location: {
          city: city.name,
          state: city.state,
          coordinates: {
            lat: city.lat + (Math.random() - 0.5) * 0.1,
            lng: city.lng + (Math.random() - 0.5) * 0.1,
          },
          address: `${Math.floor(Math.random() * 1000)}, Legal Chambers, ${city.name}`,
        },
        availability: {
          days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
          hours: '10:00 AM - 6:00 PM',
        },
        about: `Expert in ${selectedCategories.join(', ')} with over ${Math.floor(Math.random() * 25) + 3} years of experience in the Indian legal system. Dedicated to providing ethical and effective legal solutions.`,
        consultationOptions: {
          chat: true,
          voice: true,
          video: true,
          inPerson: Math.random() > 0.3,
        }
      });
    }
    
    await Lawyer.insertMany(lawyers);
    
    return NextResponse.json({ message: 'Seeding successful', count: lawyers.length });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
