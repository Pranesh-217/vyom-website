import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Storage "blob-storage/Storage";
import MixinStorage "blob-storage/Mixin";
import List "mo:core/List";
import Migration "migration";
import Nat "mo:core/Nat";

(with migration = Migration.run)
actor {
  public type ProjectStatus = {
    #ongoing;
    #completed;
    #pending;
  };

  public type Service = {
    id : Nat;
    name : Text;
    description : Text;
    image : ?Storage.ExternalBlob;
    price : Float;
  };

  public type DroneSurvey = {
    id : Nat;
    location : Text;
    areaSize : Float;
    images : [Storage.ExternalBlob];
    report : ?Text;
  };

  public type WasteModule = {
    id : Nat;
    name : Text;
    description : Text;
    capacity : Nat;
    status : {
      #active;
      #maintenance;
      #inactive;
    };
    location : Text;
    image : ?Storage.ExternalBlob;
  };

  public type EnvironmentalImpactReport = {
    id : Nat;
    title : Text;
    content : Text;
    relatedProjectId : ?Nat;
    createdAt : Nat;
  };

  public type CarbonCredit = {
    id : Nat;
    projectId : Nat;
    creditsEarned : Float;
    dateIssued : Nat;
    certificate : ?Storage.ExternalBlob;
  };

  public type MenuItem = {
    id : Nat;
    name : Text;
    price : Float;
    description : Text;
    image : ?Storage.ExternalBlob;
    available : Bool;
  };

  public type Project = {
    id : Nat;
    name : Text;
    description : Text;
    status : {
      #ongoing;
      #completed;
      #pending;
    };
    startDate : Nat;
    endDate : ?Nat;
    image : ?Storage.ExternalBlob;
  };

  public type ExternalData = {
    weather : {
      temperature : Float;
      description : Text;
      windSpeed : Float;
    };
    globalTrends : [Text];
    agricultureInfo : [Text];
    constructionBestPractices : [Text];
  };

  public type Comment = {
    id : Nat;
    projectId : Nat;
    username : Text;
    content : Text;
    timestamp : Nat;
  };

  public query ({ caller }) func fetchData(url : Text) : async Text {
    "External data fetch must be implemented in TypeScript (JS-BOB-v3). URL: " # url;
  };

  public query ({ caller }) func uploadImage(imagePath : Text) : async Text {
    "Not implemented. Upload images must be implemented in TypeScript (JS-BOB-v3). Image path: " # imagePath;
  };

  func getCurrentTimestamp() : Nat {
    1700000000;
  };

  func getCurrentFormattedDate() : Text {
    "2024-06-09";
  };

  var canisterUrl : ?Text = null;

  public shared ({ caller }) func setCanisterUrl(url : Text) : async () {
    canisterUrl := ?url;
  };

  public query ({ caller }) func getCanisterUrl() : async ?Text {
    canisterUrl;
  };

  public type ProjectData = {
    projects : [Project];
    services : [Service];
  };

  let projects = Map.empty<Nat, Project>();

  public shared ({ caller }) func createProject(
    id : Nat,
    name : Text,
    description : Text,
    status : {
      #ongoing;
      #completed;
      #pending;
    },
    startDate : Nat,
    endDate : ?Nat,
    image : ?Storage.ExternalBlob,
  ) : async Project {
    let project : Project = {
      id;
      name;
      description;
      status;
      startDate;
      endDate;
      image;
    };
    projects.add(id, project);
    project;
  };

  public query ({ caller }) func getProject(id : Nat) : async ?Project {
    projects.get(id);
  };

  public query ({ caller }) func getAllProjects() : async [Project] {
    projects.values().toArray();
  };

  public shared ({ caller }) func updateProject(
    id : Nat,
    name : Text,
    description : Text,
    status : {
      #ongoing;
      #completed;
      #pending;
    },
    startDate : Nat,
    endDate : ?Nat,
    image : ?Storage.ExternalBlob,
  ) : async Project {
    switch (projects.get(id)) {
      case (null) {
        Runtime.trap("Project not found. ID: " # id.toText());
      };
      case (?_) {
        let updatedProject : Project = {
          id;
          name;
          description;
          status;
          startDate;
          endDate;
          image;
        };
        projects.add(id, updatedProject);
        updatedProject;
      };
    };
  };

  public shared ({ caller }) func deleteProject(id : Nat) : async () {
    let existed = projects.containsKey(id);
    projects.remove(id);
    if (not existed) {
      Runtime.trap("Project not found. ID: " # id.toText());
    };
  };

  let services = Map.empty<Nat, Service>();

  public shared ({ caller }) func createService(
    id : Nat,
    name : Text,
    description : Text,
    image : ?Storage.ExternalBlob,
    price : Float,
  ) : async Service {
    let service : Service = {
      id;
      name;
      description;
      image;
      price;
    };
    services.add(id, service);
    service;
  };

  public query ({ caller }) func getServiceById(id : Nat) : async ?Service {
    services.get(id);
  };

  public query ({ caller }) func getAllServices() : async [Service] {
    services.values().toArray();
  };

  public shared ({ caller }) func updateService(
    id : Nat,
    name : Text,
    description : Text,
    image : ?Storage.ExternalBlob,
    price : Float,
  ) : async Service {
    switch (services.get(id)) {
      case (null) {
        Runtime.trap("Service not found. ID: " # id.toText());
      };
      case (?_) {
        let updatedService : Service = {
          id;
          name;
          description;
          image;
          price;
        };
        services.add(id, updatedService);
        updatedService;
      };
    };
  };

  public shared ({ caller }) func deleteService(id : Nat) : async () {
    let existed = services.containsKey(id);
    services.remove(id);
    if (not existed) {
      Runtime.trap("Service not found. ID: " # id.toText());
    };
  };

  public query ({ caller }) func searchProjects(term : Text) : async [Project] {
    let results = List.empty<Project>();
    let valuesIter = projects.values();
    for (project in valuesIter) {
      if (
        project.name.contains(#text term) or
        project.description.contains(#text term)
      ) {
        results.add(project);
      };
    };
    results.toArray();
  };

  public query ({ caller }) func searchServices(term : Text) : async [Service] {
    let results = List.empty<Service>();
    let valuesIter = services.values();
    for (service in valuesIter) {
      if (
        service.name.contains(#text term) or
        service.description.contains(#text term)
      ) {
        results.add(service);
      };
    };
    results.toArray();
  };

  public query ({ caller }) func getProjectData() : async ?ProjectData {
    let projectsArray = projects.values().toArray();
    let servicesArray = services.values().toArray();
    ?{
      projects = projectsArray;
      services = servicesArray;
    };
  };

  public query ({ caller }) func getAggregatedData(
    metadataFilter : Text,
  ) : async [(Text, Nat)] {
    let dataMap = Map.empty<Text, Nat>();
    dataMap.add(metadataFilter, dataMap.size() + 1);
    dataMap.toArray();
  };

  public shared ({ caller }) func createPublicContent(content : Text) : async Text {
    content;
  };

  public query ({ caller }) func verifyPublicContent(content : Text) : async Bool {
    content.contains(#text "Vyom Engineering");
  };

  public shared ({ caller }) func updatePublicContent(_content : Text) : async () {
    Runtime.trap("Update functionality not yet implemented for public content. ");
  };

  let droneSurveys = Map.empty<Nat, DroneSurvey>();

  public shared ({ caller }) func addDroneSurvey(
    id : Nat,
    location : Text,
    areaSize : Float,
    images : [Storage.ExternalBlob],
    report : ?Text,
  ) : async DroneSurvey {
    let survey : DroneSurvey = {
      id;
      location;
      areaSize;
      images;
      report;
    };
    droneSurveys.add(id, survey);
    survey;
  };

  public query ({ caller }) func getDroneSurvey(id : Nat) : async ?DroneSurvey {
    droneSurveys.get(id);
  };

  let wasteModules = Map.empty<Nat, WasteModule>();

  public shared ({ caller }) func addWasteModule(
    id : Nat,
    name : Text,
    description : Text,
    capacity : Nat,
    status : {
      #active;
      #maintenance;
      #inactive;
    },
    location : Text,
    image : ?Storage.ExternalBlob,
  ) : async WasteModule {
    let moduleData : WasteModule = {
      id;
      name;
      description;
      capacity;
      status;
      location;
      image;
    };
    wasteModules.add(id, moduleData);

    moduleData;
  };

  public shared ({ caller }) func getWasteModule(id : Nat) : async ?WasteModule {
    wasteModules.get(id);
  };

  let impactReports = Map.empty<Nat, EnvironmentalImpactReport>();

  public shared ({ caller }) func addImpactReport(
    id : Nat,
    title : Text,
    content : Text,
    relatedProjectId : ?Nat,
    createdAt : Nat,
  ) : async EnvironmentalImpactReport {
    let report : EnvironmentalImpactReport = {
      id;
      title;
      content;
      relatedProjectId;
      createdAt;
    };
    impactReports.add(id, report);

    report;
  };

  public shared ({ caller }) func getImpactReport(id : Nat) : async ?EnvironmentalImpactReport {
    impactReports.get(id);
  };

  let carbonCredits = Map.empty<Nat, CarbonCredit>();

  public shared ({ caller }) func addCarbonCredit(
    id : Nat,
    projectId : Nat,
    creditsEarned : Float,
    dateIssued : Nat,
    certificate : ?Storage.ExternalBlob,
  ) : async CarbonCredit {
    let credit : CarbonCredit = {
      id;
      projectId;
      creditsEarned;
      dateIssued;
      certificate;
    };
    carbonCredits.add(id, credit);

    credit;
  };

  public shared ({ caller }) func getCarbonCredit(id : Nat) : async ?CarbonCredit {
    carbonCredits.get(id);
  };

  let menuItems = Map.empty<Nat, MenuItem>();

  public shared ({ caller }) func addMenuItem(
    id : Nat,
    name : Text,
    price : Float,
    description : Text,
    image : ?Storage.ExternalBlob,
    available : Bool,
  ) : async MenuItem {
    let item : MenuItem = {
      id;
      name;
      price;
      description;
      image;
      available;
    };
    menuItems.add(id, item);

    item;
  };

  public shared ({ caller }) func getMenuItem(id : Nat) : async ?MenuItem {
    menuItems.get(id);
  };

  include MixinStorage();
};
