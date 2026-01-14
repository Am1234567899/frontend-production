
import toast, { Toaster } from "react-hot-toast";
import ReactDOM from "react-dom";
import { InfoIcon, DeleteAlertIcon, ErrorIcon, SuccessIcon, WarningIcon } from "../../../assets/SVGIcons/CommonIcon";

toast.info = (msg, opts = {}) =>
  toast(msg, {
    icon: <InfoIcon />,
    style: {
      display: "inline-flex",
      width: "auto",
      maxWidth: "80%",

      height: "28px",
      padding: "0px 14px",
      alignItems: "center",
      gap: "10px",
      flexShrink: 0,
      borderRadius: "5px",
      background: "#E5F6FD",
      color: "#13526E",
      fontFamily: "Inter",
      fontSize: "12px",
      fontStyle: "normal",
      fontWeight: 500,
      lineHeight: "14px",

      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis",
      letterSpacing: "0.034px",
    },
    ...opts,
  });

toast.warning = (msg, opts = {}) =>
  toast(msg, {
    icon: <WarningIcon />,
    style: {
      display: "inline-flex",
      width: "auto",
      maxWidth: "80%",

      height: "28px",
      padding: "0px 14px",
      justifyContent: "center",
      alignItems: "center",
      gap: "10px",
      flexShrink: 0,
      borderRadius: "5px",
      background: "#FFF4E5",
      color: "#663C00",
      fontFamily: "Inter",
      fontSize: "12px",
      fontStyle: "normal",
      fontWeight: 500,
      lineHeight: "14px",
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis",
      letterSpacing: "0.034px",
    },
    ...opts,
  });
toast.delete = (msg, opts = {}) =>
  toast(msg, {
    icon: <DeleteAlertIcon />,
    style: {
      display: "inline-flex",
      width: "auto",
      maxWidth: "80%",

      height: "28px",
      padding: "0px 14px",
      justifyContent: "center",
      alignItems: "center",
      gap: "10px",
      flexShrink: 0,
      borderRadius: "5px",
      background: "#FDEDED",
      color: "#5F2120",
      fontFamily: "Inter",
      fontSize: "12px",
      fontStyle: "normal",
      fontWeight: 500,
      lineHeight: "14px",
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis",
      letterSpacing: "0.034px",
    },
    ...opts,
  });

toast.success = (msg, opts = {}) =>
  toast(msg, {
    icon: <SuccessIcon />,
    style: {
      display: "inline-flex",
      width: "auto",
      maxWidth: "80%",

      height: "28px",
      padding: "0px 14px",
      justifyContent: "center",
      alignItems: "center",
      gap: "10px",
      flexShrink: 0,
      borderRadius: "5px",
      background: "#EDF7ED",
      color: "#204822", // updated
      fontFamily: "Inter",
      fontSize: "12px",
      fontStyle: "normal",
      fontWeight: 500,
      lineHeight: "14px",

      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis",
      letterSpacing: "0.034px",

    },
    ...opts,
  });
toast.error = (msg, opts = {}) =>
  toast(msg, {
    icon: <ErrorIcon />,
    style: {
      display: "inline-flex",
      width: "auto",
      maxWidth: "80%",

      height: "28px",
      padding: "0px 14px",
      justifyContent: "center",
      alignItems: "center",
      gap: "10px",
      flexShrink: 0,
      borderRadius: "5px",
      background: "#FDEDED",
      color: "#5F2120",
      fontFamily: "Inter",
      fontSize: "12px",
      fontStyle: "normal",
      fontWeight: 500,
      lineHeight: "14px",
      letterSpacing: "0.034px",

      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis",
    },
    ...opts,
  });

const ToasterWrapper = () => {


  return ReactDOM.createPortal(
    <Toaster
      position="top-center"
      containerStyle={{
        zIndex: 999999,
      }}
      toastOptions={{
        style: {
          zIndex: 999999,
        },
      }}
    />,
    document.body
  );
};
export default ToasterWrapper;

