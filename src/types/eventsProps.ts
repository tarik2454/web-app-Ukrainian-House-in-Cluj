export interface EventDataProps {
  id: string;
  publicationDate?: string;
  title: string;
  img?: string;
  file?: File | null;
  description: string;
  eventDate?: {
    date?: string;
    time?: string;
    location?: string;
  };
  registration?: boolean;
  tags: string[];
  favorite?: boolean;
}

export interface EventFormValues {
  title: string;
  description: string;
  publicationDate: string;
  eventDate?: EventDataProps["eventDate"];
  registration: boolean;
  tags: string;
  file?: FileList;
}

export interface EventsListProps {
  eventsData?: EventDataProps[];
  mainPage?: boolean;
}
