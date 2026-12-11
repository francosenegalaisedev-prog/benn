// Titre et description de chaque page (balises <title>, description, partage). Les repères __DOMAINE__… sont remplis
// au rendu par fill() de src/config.ts.

export const SEO: Record<string, { title: string; description: string }> = {
  index: {
    title: "benn · Agence de communication phygitale au Sénégal",
    description: "benn, première agence phygitale au Sénégal : marketing, vidéo et drone, community management, supports à QR code, sites web et référencement. Depuis Saly."
  },
  "marketing-phygital": {
    title: "Marketing phygital au Sénégal · benn",
    description: "benn, pôle marketing phygital : attirer, convertir et fidéliser vos clients sur tous les canaux, en point de vente comme en ligne. Saly, Sénégal."
  },
  audiovisuel: {
    title: "Audiovisuel au Sénégal : vidéo, photo et drone · benn",
    description: "benn, pôle audiovisuel : tournages, photo et prises de vue par drone pour faire connaître, valoriser et diffuser vos messages. Saly, Sénégal."
  },
  communication: {
    title: "Communication et community management au Sénégal · benn",
    description: "benn, pôle communication : logo et charte graphique, création digitale, community management et page Google Business, pour une marque reconnaissable."
  },
  "dispositifs-phygitaux": {
    title: "Dispositifs phygitaux et supports à QR code · benn",
    description: "benn, pôle dispositifs phygitaux : supports à QR code fabriqués dans notre atelier et posés chez vous, pour relier vos lieux à vos services digitaux."
  },
  "developpement-informatique": {
    title: "Création de sites web et référencement au Sénégal · benn",
    description: "Sites vitrines, sites marchands, applications, IA et chatbots, référencement SEO et GEO : le pôle développement informatique de benn, à Saly, au Sénégal."
  },
  realisations: {
    title: "Réalisations · benn, agence phygitale au Sénégal",
    description: "Réalisations de benn : prises de vue par drone, visites virtuelles, tournages, et démonstrations de la méthode phygitale."
  },
  agence: {
    title: "L’agence et l’équipe · benn, Saly",
    description: "L’agence benn : vision, mission, valeurs, organisation en cinq pôles et équipe, à Saly Niakh Niakhal."
  },
  "grands-comptes": {
    title: "Grands comptes et institutions · benn",
    description: "Programme grands comptes benn : entreprises, institutions et réseaux à plusieurs sites. Un interlocuteur dédié, une équipe d’experts, la pose en série."
  },
  contact: {
    title: "Contact et devis · benn, agence à Saly",
    description: "Devis benn : un formulaire court, un message prêt pour WhatsApp. Atelier à Saly Niakh Niakhal, Mbour. Téléphone et WhatsApp : __TEL__."
  },
  "404": {
    title: "Page introuvable · benn",
    description: "Cette adresse a peut-être changé : repartez de l’accueil de benn ou écrivez-nous."
  }
};
