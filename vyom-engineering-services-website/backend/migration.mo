module {
  type OldActor = {
    var canisterUrl : ?Text;
  };

  type NewActor = {
    var canisterUrl : ?Text;
  };

  public func run(old : OldActor) : NewActor {
    { var canisterUrl = old.canisterUrl };
  };
};
