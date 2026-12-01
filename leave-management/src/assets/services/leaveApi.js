
const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxw3UNv8zPILUBjmjzTG-YN9ZgF7PDxq-5xuXiuJmNV9f8tMZPqGLcVeebqmlmwwUsqwg/exec";


export function getDashboardData() {
  return new Promise((resolve, reject) => {
    const callbackName =
      "leaveFlowCallback_" +
      Date.now() +
      "_" +
      Math.random().toString(36).slice(2);

    const params = new URLSearchParams({
      action: "dashboard",
      callback: callbackName
    });

    const script = document.createElement("script");
    script.src = `${SCRIPT_URL}?${params.toString()}`;

    const cleanup = () => {
      delete window[callbackName];
      script.remove();
      clearTimeout(timeout);
    };

    const timeout = setTimeout(() => {
      cleanup();
      reject(new Error("Dashboard loading timed out."));
    }, 20000);

    window[callbackName] = (response) => {
      cleanup();

      if (response?.success) {
        resolve(response);
      } else {
        reject(new Error(response?.message || "Unable to load dashboard"));
      }
    };

    script.onerror = () => {
      cleanup();
      reject(new Error("Unable to connect to Google Sheets."));
    };

    document.body.appendChild(script);
  });
}



export function submitLeaveRequest(data) {
  return new Promise((resolve, reject) => {
    const callbackName =
      "leaveFlowCallback_" +
      Date.now() +
      "_" +
      Math.random().toString(36).slice(2);

    const params = new URLSearchParams({
      action: "submit",
      callback: callbackName,
      studentId: data.studentId,
      fromDate: data.fromDate,
      toDate: data.toDate,
      fromTime: data.fromTime || "",
      toTime: data.toTime || "",
      leaveType: data.leaveType,
      remark: data.remark,
      additionalDetails: data.additionalDetails || "",
      appliedBy: data.appliedBy
    });

    const script = document.createElement("script");
    script.src = `${SCRIPT_URL}?${params.toString()}`;

    const cleanup = () => {
      delete window[callbackName];
      script.remove();
      clearTimeout(timeout);
    };

    const timeout = setTimeout(() => {
      cleanup();
      reject(new Error("Request timed out. Please try again."));
    }, 20000);

    window[callbackName] = (response) => {
      cleanup();

      if (response && response.success) {
        resolve(response);
      } else {
        reject(
          new Error(response?.message || "Submission failed")
        );
      }
    };

    script.onerror = () => {
      cleanup();
      reject(new Error("Unable to connect to LeaveFlow API."));
    };

    document.body.appendChild(script);
  });
}
