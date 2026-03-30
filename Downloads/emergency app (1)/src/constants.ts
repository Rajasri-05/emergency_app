import { EmergencyCategory } from './types';

export const EMERGENCY_CATEGORIES: { type: EmergencyCategory; icon: string; description: string }[] = [
  {
    type: 'Plumbing',
    icon: 'Droplets',
    description: 'Water leaks, burst pipes, or drainage issues.',
  },
  {
    type: 'Electrical',
    icon: 'Zap',
    description: 'Power outages, sparks, or faulty wiring.',
  },
  {
    type: 'Gas',
    icon: 'Flame',
    description: 'Gas leaks or boiler problems.',
  },
  {
    type: 'Handyman',
    icon: 'Wrench',
    description: 'General home maintenance and repairs.',
  },
  {
    type: 'Locksmith',
    icon: 'Key',
    description: 'Lockouts, key replacements, or security issues.',
  },
  {
    type: 'HVAC',
    icon: 'Wind',
    description: 'Heating, ventilation, and air conditioning issues.',
  },
  {
    type: 'Other',
    icon: 'HelpCircle',
    description: 'Any other urgent home maintenance issues.',
  },
];

export const EMERGENCY_CONTACTS = [
  { name: 'National Emergency', number: '112' },
  { name: 'Police Department', number: '100' },
  { name: 'Fire Department', number: '101' },
  { name: 'Ambulance Service', number: '108' },
  { name: 'Women Helpline', number: '1091' },
  { name: 'Child Helpline', number: '1098' },
];
