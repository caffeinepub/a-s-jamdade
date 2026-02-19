import Principal "mo:core/Principal";
import Text "mo:core/Text";
import List "mo:core/List";
import Runtime "mo:core/Runtime";

actor {
  public type JobLoanApplication = {
    applicantName : Text;
    contactDetails : Text;
    employmentInfo : Text;
    loanAmount : Nat;
    principalId : Principal;
  };

  public type BusinessLoanApplication = {
    businessName : Text;
    businessType : Text;
    revenueDetails : Text;
    loanAmount : Nat;
    principalId : Principal;
  };

  let jobLoanApplications = List.empty<JobLoanApplication>();
  let businessLoanApplications = List.empty<BusinessLoanApplication>();

  public shared ({ caller }) func submitJobLoanApplication(
    applicantName : Text,
    contactDetails : Text,
    employmentInfo : Text,
    loanAmount : Nat,
  ) : async () {
    let application : JobLoanApplication = {
      applicantName;
      contactDetails;
      employmentInfo;
      loanAmount;
      principalId = caller;
    };
    jobLoanApplications.add(application);
  };

  public shared ({ caller }) func submitBusinessLoanApplication(
    businessName : Text,
    businessType : Text,
    revenueDetails : Text,
    loanAmount : Nat,
  ) : async () {
    let application : BusinessLoanApplication = {
      businessName;
      businessType;
      revenueDetails;
      loanAmount;
      principalId = caller;
    };
    businessLoanApplications.add(application);
  };

  public query ({ caller }) func getJobLoanApplications() : async [JobLoanApplication] {
    jobLoanApplications.toArray();
  };

  public query ({ caller }) func getBusinessLoanApplications() : async [BusinessLoanApplication] {
    businessLoanApplications.toArray();
  };

  public shared ({ caller }) func checkCreditScore(income : Nat, debt : Nat, jobHistory : Text) : async Nat {
    if (income == 0) {
      Runtime.trap("Income cannot be zero");
    };

    var score : Nat = 600;

    if (debt < income / 2) {
      score += 100;
    };

    switch (jobHistory) {
      case ("stable") { score += 50 };
      case ("unstable") { score += 0 };
      case ("recently_changed") { score += 25 };
      case (_) { score += 0 };
    };

    if (score > 850) {
      850;
    } else {
      score;
    };
  };
};
