import type { Schema, Struct } from '@strapi/strapi';

export interface HeaderNavItem extends Struct.ComponentSchema {
  collectionName: 'components_header_nav_items';
  info: {
    displayName: 'Nav Item';
  };
  attributes: {
    key: Schema.Attribute.Enumeration<
      ['about', 'services', 'avgs', 'how', 'testimonials', 'contact']
    >;
    label: Schema.Attribute.String;
  };
}

export interface LeistungenServices extends Struct.ComponentSchema {
  collectionName: 'components_leistungen_services';
  info: {
    displayName: 'services';
  };
  attributes: {
    servicesDesc: Schema.Attribute.Text;
    servicesItem: Schema.Attribute.Enumeration<
      [
        'servicesItem1',
        'servicesItem2',
        'servicesItem3',
        'servicesItem4',
        'servicesItem5',
        'servicesItem6',
      ]
    >;
    servicesTitle: Schema.Attribute.String;
  };
}

export interface TestimonialTestimonials extends Struct.ComponentSchema {
  collectionName: 'components_testimonial_testimonials';
  info: {
    displayName: 'testimonials';
  };
  attributes: {
    avatar: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    comment: Schema.Attribute.Text;
    name: Schema.Attribute.String;
    stars: Schema.Attribute.Integer;
    testimonials: Schema.Attribute.Enumeration<
      [
        'testimonial1',
        'testimonial2',
        'testimonial3',
        'testimonial4',
        'testimonial5',
        'testimonial6',
        'testimonial7',
        'testimonial8',
        'testimonial9',
        'testimonial10',
      ]
    >;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'header.nav-item': HeaderNavItem;
      'leistungen.services': LeistungenServices;
      'testimonial.testimonials': TestimonialTestimonials;
    }
  }
}
