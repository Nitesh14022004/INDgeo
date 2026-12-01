export type Service = {
  slug: string;
  number: string;
  title: ServiceTitle;
  description: string;
  href: string;
  visualLabel: string;
  visualSrc: string;
  gallery?: { src: string; label: string }[];
  overview: string;
  workflow: { title: string; description: string }[];
  outputsLabel: string;
  outputs: string[];
  applications: string[];
  heroHeading: string;
  heroDescription: string;
  overviewHeading: string;
  processHeading: string;
};

export const serviceNames = ["Roof Measurement", "LiDAR", "Photogrammetry", "Mapping"] as const;
type ServiceTitle = (typeof serviceNames)[number];

export const services: Service[] = [
  {
    slug: "roof-measurement",
    number: "01",
    title: serviceNames[0],
    description: "Roof measurement workflows use aerial imagery and spatial processing to derive information about roof dimensions, areas and geometry.",
    href: "/services/roof-measurement",
    visualLabel: "Roof geometry",
    visualSrc: "/images/photos/roof-measurement/roof2.jpeg",
    gallery: [
      { src: "/images/photos/roof-measurement/roof1.jpeg", label: "Roof plan" },
      { src: "/images/photos/roof-measurement/roof2.jpeg", label: "Roof dimensions" },
      { src: "/images/photos/roof-measurement/roof3.jpeg", label: "Roof layout" },
      { src: "/images/photos/roof-measurement/roof4.jpeg", label: "Roof geometry" },
    ],
    overview: "Roof measurement uses aerial imagery and spatial processing techniques to derive measurable information about a roof or building structure. Depending on the source data and project requirements, this can include dimensions, areas, roof sections and geometric information. The suitability of aerial measurement depends on factors such as image quality, viewing geometry, spatial resolution, visibility and the characteristics of the roof.",
    workflow: [
      { title: "Aerial imagery", description: "Suitable aerial imagery is acquired or provided for the target property." },
      { title: "Image processing", description: "Imagery is processed to establish the spatial context and visible roof geometry." },
      { title: "Measurement", description: "Relevant dimensions, areas and geometric information are derived from the processed data." },
      { title: "Output", description: "Measurements and visual information are organized according to the intended application." },
    ],
    outputsLabel: "Typical information",
    outputs: ["Roof dimensions", "Roof area", "Roof geometry", "Individual roof sections", "Visual measurement references"],
    applications: ["Planning", "Estimation", "Property assessment", "Roof documentation", "Spatial analysis"],
    heroHeading: "Extracting roof geometry from aerial data.",
    heroDescription: "Roof measurement workflows use suitable aerial imagery and spatial processing to derive information about roof dimensions, areas and geometry.",
    overviewHeading: "What is roof measurement?",
    processHeading: "From aerial imagery to roof geometry.",
  },
  {
    slug: "lidar",
    number: "02",
    title: serviceNames[1],
    description: "LiDAR uses laser measurements to build detailed three-dimensional representations of the environment. Its resulting spatial data can support terrain analysis, elevation modelling and three-dimensional mapping.",
    href: "/services/lidar",
    visualLabel: "Spatial point data",
    visualSrc: "/images/photos/lidar/Lidar.jpeg",
    overview: "LiDAR, or Light Detection and Ranging, is an active remote-sensing method that measures distance using laser pulses. The collected returns can be processed into three-dimensional point-cloud data representing surfaces and objects detected by the sensor. The resulting spatial data can support elevation analysis, terrain modelling, three-dimensional mapping and other applications depending on the characteristics of the dataset and the intended use.",
    workflow: [
      { title: "Data acquisition", description: "LiDAR sensors collect laser measurements across the area of interest." },
      { title: "Point cloud", description: "The returned measurements are organized into three-dimensional point-cloud data." },
      { title: "Processing & classification", description: "Point data can be processed and classified according to the requirements of the intended application." },
      { title: "Derived information", description: "Processed LiDAR data can support elevation models, terrain analysis, three-dimensional visualization and other spatial outputs." },
    ],
    outputsLabel: "Typical outputs",
    outputs: ["Point clouds", "Elevation information", "Terrain models", "3D spatial data"],
    applications: ["Terrain analysis", "Elevation analysis", "3D mapping", "Infrastructure documentation", "Spatial analysis"],
    heroHeading: "Three-dimensional detail from laser measurements.",
    heroDescription: "LiDAR uses emitted laser pulses and their returned signals to measure distance and construct detailed three-dimensional spatial information about the environment.",
    overviewHeading: "What is LiDAR?",
    processHeading: "From laser returns to spatial information.",
  },
  {
    slug: "photogrammetry",
    number: "03",
    title: serviceNames[2],
    description: "Photogrammetry uses overlapping imagery to derive spatial information about an environment. Processed aerial imagery can support mapping, measurement, surface modelling and three-dimensional reconstruction.",
    href: "/services/photogrammetry",
    visualLabel: "Aerial imagery",
    visualSrc: "/images/photos/photogrammetry/photogrammatry.jpeg",
    overview: "Photogrammetry is a method of extracting measurements and spatial information from photographs. When suitable overlapping imagery is processed using photogrammetric techniques, the resulting data can represent the geometry and appearance of the mapped environment. Depending on the source imagery, processing workflow and project requirements, photogrammetry can support orthomosaic generation, point-cloud creation, surface modelling and three-dimensional reconstruction.",
    workflow: [
      { title: "Image capture", description: "Suitable imagery is acquired or provided with the coverage and overlap required for the intended processing workflow." },
      { title: "Image processing", description: "Images are aligned and processed to establish their spatial relationships." },
      { title: "Reconstruction", description: "Photogrammetric processing is used to derive three-dimensional spatial information from the imagery." },
      { title: "Output", description: "Processed results are organized into the spatial products required for the intended application." },
    ],
    outputsLabel: "Typical outputs",
    outputs: ["Orthomosaic", "Point cloud", "Surface model", "3D reconstruction"],
    applications: ["Aerial mapping", "Site documentation", "Spatial measurement", "Terrain and surface analysis", "3D reconstruction", "Mapping support"],
    heroHeading: "From imagery to measurable space.",
    heroDescription: "Photogrammetry uses overlapping images to derive spatial information about an environment. Through image alignment, geometric reconstruction and processing, imagery can be transformed into measurable two-dimensional and three-dimensional datasets.",
    overviewHeading: "What is photogrammetry?",
    processHeading: "From imagery to spatial data.",
  },
  {
    slug: "mapping",
    number: "04",
    title: serviceNames[3],
    description: "Mapping brings spatial information together in a structured geographic representation for visualization, measurement and analysis.",
    href: "/services/mapping",
    visualLabel: "Geographic representation",
    visualSrc: "/images/photos/mapping/mapping.jpeg",
    overview: "Mapping brings spatial information together in a structured geographic representation, helping users interpret locations, features and relationships across an area. Depending on the source data and project requirements, mapping workflows can support the preparation of geospatial datasets for visualization, measurement and analysis.",
    workflow: [
      { title: "Source data", description: "Suitable imagery or spatial data is assembled for the area and intended mapping requirement." },
      { title: "Feature representation", description: "Visible or identified geographic features are organized into a consistent spatial representation." },
      { title: "Data preparation", description: "The mapped information is reviewed and structured for the intended visualization or analysis workflow." },
      { title: "Output", description: "Mapping outputs are organized in a format suited to the project's requirements." },
    ],
    outputsLabel: "Potential outputs",
    outputs: ["Mapped geographic features", "Spatial data layers", "Visual mapping references", "Analysis-ready mapping data"],
    applications: ["Aerial and image-based mapping", "Geographic feature representation", "Spatial data visualization", "Infrastructure and site mapping", "Planning and analysis support"],
    heroHeading: "Mapping & spatial data.",
    heroDescription: "Mapping organizes spatial information into a geographic representation that can help users interpret locations, features and relationships across an area.",
    overviewHeading: "What is mapping?",
    processHeading: "From source data to geographic representation.",
  },
];

export function getService(slug: string): Service {
  const service = services.find((item) => item.slug === slug);
  if (!service) throw new Error(`Unknown service: ${slug}`);
  return service;
}
