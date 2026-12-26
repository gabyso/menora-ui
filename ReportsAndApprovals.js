import React, { useEffect, useRef, useState } from "react";
import GeneralMessageModal from "../modal/GeneralMessageModal";
import ReportsAndApprovalsAction from "./reportsAndApprovalsAction/ReportsAndApprovalsAction";
import get from "lodash/get";
import { getEmployeeData, writeToBam } from "../../common/functions";
import { connect, useDispatch } from "react-redux";
import {
  setCurrentTab,
  setSelectedReport,
  setSelectedRole,
  setFilterStrip,
  setReportDataStripToggle,
  setSelectedBusinessLine,
  setMidurData,
  setRefundsReportSearch,
  setCommisionedReports,
} from "../../redux/actions";
import { BAM_CONFIG } from "../../../globals";
import Typography from "@material-ui/core/Typography";
import styled from "styled-components";
import {
  Accordion,
  Button,
  Divider,
  Loader,
  RadioGroup,
  Tabs,
} from "@menora-ui/components-legacy";
import {
  ColorTextPrimary,
  Space2,
  Space3,
  Space4,
  Space6,
  TypeSubheadingFontSize,
  TypeSubheadingFontWeight,
  TypeSubheadingLineHeight,
} from "@menora-ui/tokens";

const PRODUCTS = [
  { key: "pension", value: "pension", label: "פנסיה" },
  {
    key: "socialBenefit",
    value: "gemel-and-hishtalmut",
    label: "גמל והשתלמות",
  },
  { key: "life", value: "life", label: "ביטוח חיים" },
];

const SETTINGS = "reports-settings";
const PRODUCT_GROUP_ID = "reports-product";
const REPORT_HEADING_ID = "reports-type-heading";
const REPORT_TAB_ID = (index) => `product-select-report-click-${index}`;

const headingStyle = {
  fontFamily: "inherit",
  fontSize: TypeSubheadingFontSize,
  fontWeight: TypeSubheadingFontWeight,
  lineHeight: TypeSubheadingLineHeight,
  color: ColorTextPrimary,
};

const ReportsAndApprovals = (props) => {
  const [selectedRadioButton, setSelectedRadioButton] = useState(
    getFirstAvailableRadio(),
  );
  const [selectRoleView, setSelectRoleView] = useState(false);
  const [savedMidurData, setSavedMidurData] = useState({
    isPension: null,
    isSocialBenefit: null,
    isLife: null,
  });
  const [isDesktop, setIsDesktop] = useState(props.isDesktop);
  const [openFilter, setOpenFilter] = useState(props.openedFilter);
  const [resolvedRoles, setResolvedRoles] = useState({});
  const initializedDesktopTab = useRef(null);
  const dispatch = useDispatch();

  // Existing application behavior, retained from the source screenshots.
  useEffect(() => {
    setIsDesktop(props.isDesktop);
  }, [props.isDesktop]);

  useEffect(() => {
    (async () => {
      let isPension = selectedRadioButton === "pension";
      let isSocialBenefit = selectedRadioButton === "gemel-and-hishtalmut";
      let isLife = selectedRadioButton === "life";

      let businessLines = {
        isPension: isPension,
        isSocialBenefit: isSocialBenefit,
        isLife: isLife,
      };

      let businessLine = returnKeyOfFirstTrueFromObject(businessLines);
      let midurFetch = get(savedMidurData, businessLine, null);

      if (!midurFetch) {
        try {
          midurFetch = await getEmployeeData(businessLines);
          midurFetch = midurFetch.userRoles;
        } catch (e) {
          // Existing error handling intentionally unchanged.
        }
      }

      setSavedMidurData({ ...savedMidurData, [businessLine]: midurFetch });
      dispatch(setMidurData({ ...savedMidurData, [businessLine]: midurFetch }));
      setResolvedRoles((previous) => ({ ...previous, [businessLine]: true }));
    })();
  }, [selectedRadioButton]);

  useEffect(() => {
    setOpenFilter(props.openedFilter);
  }, [props.openedFilter]);

  const getSelectedLine = () => {
    let isPension = selectedRadioButton === "pension";
    let isSocialBenefit = selectedRadioButton === "gemel-and-hishtalmut";
    let isLife = selectedRadioButton === "life";

    let businessLines = {
      isPension: isPension,
      isSocialBenefit: isSocialBenefit,
      isLife: isLife,
    };

    let businessLine = returnKeyOfFirstTrueFromObject(businessLines);
    return businessLine;
  };

  const checkIfItemWillOpenLink = () => {
    let businessLine = getSelectedLine();
    if (
      get(savedMidurData, `${businessLine}.operator`, false) &&
      get(savedMidurData, `${businessLine}.employer`, false)
    ) {
      return false;
    } else if (
      get(savedMidurData, `${businessLine}.operator`, false) &&
      !get(savedMidurData, `${businessLine}.employer`, false)
    ) {
      return true;
    } else if (
      !get(savedMidurData, `${businessLine}.operator`, false) &&
      get(savedMidurData, `${businessLine}.employer`, false)
    ) {
      return true;
    }
  };

  const inputChange = (selectedRadio) => {
    writeToBam({
      eventName: BAM_CONFIG.EVENT_NAME_CLICK_ON_PRODUCT,
      screenName: BAM_CONFIG.SCREEN_NAME_REPORTS_AND_APPROVALS_LOBBY,
      linkName: BAM_CONFIG.SELECT_PRODUCTS_MAPPING[selectedRadio],
    });

    if (selectedRadio !== selectedRadioButton) {
      initializedDesktopTab.current = null;
      switch (selectedRadio) {
        case "pension":
          setSelectedRadioButton(selectedRadio);
          break;
        case "gemel-and-hishtalmut":
          setSelectedRadioButton(selectedRadio);
          break;
        case "life":
          setSelectedRadioButton(selectedRadio);
          break;
        default:
          break;
      }

      dispatch(setSelectedReport(null));
      dispatch(setSelectedRole("employer"));
      dispatch(setCurrentTab(-1));
      dispatch(setSelectedBusinessLine(selectedRadio));
      dispatch(setCommisionedReports());
      dispatch(
        setRefundsReportSearch({
          selectedEmployer: null,
          startDateValue: null,
          endDateValue: null,
          fromAmount: null,
          toAmount: null,
          apiSearchResult: [],
        }),
      );
    }
  };

  const returnKeyOfFirstTrueFromObject = (object) => {
    for (const key in object) {
      if (object.hasOwnProperty(key)) {
        const element = object[key];
        if (element) {
          return key;
        }
      }
    }
  };

  const onReportSelected = async (event, report, index, trackClick = true) => {
    if (
      !props.isDesktop &&
      props.selectedReport &&
      props.selectedReport.index == index
    ) {
      dispatch(setSelectedReport(null));
      return;
    }

    let businessLine = getSelectedLine();

    if (!report.redirectURL) {
      dispatch(setSelectedReport({ ...report, index }));
      setSelectRoleView(false);
      dispatch(setSelectedRole("employer"));

      if (trackClick) {
        writeToBam({
          eventName: BAM_CONFIG.EVENT_NAME_CLICK_ON_REPORT,
          screenName: BAM_CONFIG.SCREEN_NAME_REPORTS_AND_APPROVALS_LOBBY,
          reportName: report.name,
          linkName: BAM_CONFIG.SELECT_PRODUCTS_MAPPING[selectedRadioButton],
          businessLine: props.selectedBusinessLine,
        });
      }

      if (
        get(savedMidurData, `${businessLine}.operator`, false) &&
        get(savedMidurData, `${businessLine}.employer`, false)
      ) {
        dispatch(setMidurData({ role: "employer" }));
      } else if (
        get(savedMidurData, `${businessLine}.operator`, false) &&
        !get(savedMidurData, `${businessLine}.employer`, false)
      ) {
        dispatch(setMidurData({ role: "operator" }));
      } else if (
        !get(savedMidurData, `${businessLine}.operator`, false) &&
        get(savedMidurData, `${businessLine}.employer`, false)
      ) {
        dispatch(setMidurData({ role: "employer" }));
      }
    } else {
      let role = null;

      if (
        get(savedMidurData, `${businessLine}.operator`, false) &&
        get(savedMidurData, `${businessLine}.employer`, false)
      ) {
        setSelectRoleView(true);
        dispatch(setSelectedReport({ ...report, index }));
        dispatch(setSelectedRole("employer"));
        dispatch(setMidurData({ role: "employer" }));
      } else if (
        get(savedMidurData, `${businessLine}.operator`, false) &&
        !get(savedMidurData, `${businessLine}.employer`, false)
      ) {
        role = "operator";
        dispatch(setMidurData({ role }));
      } else if (
        !get(savedMidurData, `${businessLine}.operator`, false) &&
        get(savedMidurData, `${businessLine}.employer`, false)
      ) {
        role = "employer";
        dispatch(setMidurData({ role }));
      } else {
        // Existing fallback: neither operator nor employer.
        dispatch(setSelectedReport(null));
      }

      writeToBam({
        eventName: BAM_CONFIG.EVENT_NAME_CLICK_ON_REPORT,
        screenName: BAM_CONFIG.SCREEN_NAME_REPORTS_AND_APPROVALS_LOBBY,
        reportName: report.name,
        linkName: BAM_CONFIG.SELECT_PRODUCTS_MAPPING[selectedRadioButton],
        userTypeDesc: role == "operator" ? "מתפעל" : "מעסיק",
        businessLine: props.selectedBusinessLine,
      });

      if (role) {
        setSelectRoleView(false);
        let url = `${report.redirectURL}&assignedRole=${role}`;
        window.location.href = url;
      }
    }
  };

  const handleStripClick = () => {
    if (!props.reportDataStripToggleView) dispatch(setFilterStrip());
    else if (props.openedFilter && !props.reportDataStripToggle) {
      dispatch(setReportDataStripToggle(true));
      dispatch(setFilterStrip(false));
    } else if (!props.openedFilter && props.reportDataStripToggle) {
      dispatch(setReportDataStripToggle(false));
      dispatch(setFilterStrip(true));
    }
  };

  function getFirstAvailableRadio() {
    for (let orderItem of PRODUCTS) {
      if (props.permissions[orderItem.key]) {
        return orderItem.value;
      }
    }
  }

  const radioOptions = PRODUCTS.filter(({ key }) => props.permissions[key]).map(
    ({ value, label }) => ({
      value,
      label: (
        <span id={value} data-mnr-bo={`radio-button-${value}`}>
          {label}
        </span>
      ),
    }),
  );

  const reports = get(props, "reports." + selectedRadioButton, null) || [];
  const reportSelected = (index) =>
    !!props.selectedReport && props.selectedReport.index == index;

  const validTabIndex =
    Number.isInteger(props.currentTab) &&
    props.currentTab >= 0 &&
    props.currentTab < reports.length;
  const desktopTabIndex = reports.length
    ? validTabIndex
      ? props.currentTab
      : 0
    : -1;
  const rolesReady = Boolean(resolvedRoles[getSelectedLine()]);
  const desktopTabKey = (index) => selectedRadioButton + ":" + index;

  // The design system always selects an available tab. Initialize the
  // corresponding inline report once, after the existing role lookup settles.
  // Default selection is not a user click and must never redirect or log BAM.
  // Reconcile against Redux after each render; the ref makes this idempotent.
  useEffect(() => {
    if (!isDesktop || !props.isDesktop) {
      initializedDesktopTab.current = null;
      return;
    }
    if (!openFilter || desktopTabIndex < 0) return;

    if (props.currentTab !== desktopTabIndex) {
      dispatch(setCurrentTab(desktopTabIndex));
    }

    const key = desktopTabKey(desktopTabIndex);
    if (initializedDesktopTab.current === key) return;

    const report = reports[desktopTabIndex];
    if (reportSelected(desktopTabIndex) || report.redirectURL) {
      initializedDesktopTab.current = key;
      return;
    }
    if (!rolesReady) return;

    initializedDesktopTab.current = key;
    onReportSelected(undefined, report, desktopTabIndex, false);
  });

  const onDesktopTabChange = (value) => {
    const index = Number(value);
    const report = reports[index];
    if (!Number.isInteger(index) || !report) return;

    // Direct activation keeps the existing application behavior. Before roles
    // resolve, show the explicit open-report action instead of navigating.
    if (report.redirectURL || rolesReady) {
      initializedDesktopTab.current = desktopTabKey(index);
    }
    dispatch(setCurrentTab(index));
    if (!report.redirectURL || rolesReady) {
      onReportSelected(undefined, report, index);
    }
  };

  // Retain the original report-specific component and its props. Its form,
  // upload, redirects and report generation are not part of this UI migration.
  const renderReportContent = () => (
    <ReportsAndApprovalsAction
      selectRoleView={selectRoleView}
      selectedProduct={selectedRadioButton}
    />
  );

  const renderDesktopReportContent = (report, index) => {
    if (reportSelected(index)) return renderReportContent();

    if (report.redirectURL) {
      return (
        <Button
          disabled={!rolesReady}
          onClick={(event) => onReportSelected(event, report, index)}
        >
          פתיחת דוח
        </Button>
      );
    }

    return !rolesReady ? <Loader label="טוען נתוני דוח" /> : null;
  };

  const renderMobileReports = () => (
    <div className="reports-mobile-list">
      {reports.map((item, index) => {
        const value = String(index);
        const directNavigation = item.redirectURL && checkIfItemWillOpenLink();
        const title = (
          <span data-mnr-bo={`product-select-header-${index}`}>
            {item.name}
          </span>
        );

        return (
          <React.Fragment key={index}>
            <div id={REPORT_TAB_ID(index)} data-mnr-bo={REPORT_TAB_ID(index)}>
              {directNavigation ? (
                // This action redirects; it must not announce a collapsed panel.
                <Button
                  variant="ghost"
                  tone="neutral"
                  size="large"
                  fullWidth
                  onClick={(event) => onReportSelected(event, item, index)}
                >
                  {title}
                </Button>
              ) : (
                <Accordion
                  type="single"
                  variant="plain"
                  headingLevel={4}
                  value={reportSelected(index) ? [value] : []}
                  onValueChange={() => onReportSelected(undefined, item, index)}
                  items={[
                    {
                      value,
                      title,
                      content: reportSelected(index)
                        ? renderReportContent()
                        : null,
                    },
                  ]}
                />
              )}
            </div>
            {index < reports.length - 1 && <Divider decorative />}
          </React.Fragment>
        );
      })}
    </div>
  );

  return (
    <ReportsAndApprovalsStyle {...props.passedProps} dir="rtl" lang="he">
      <div data-mnr-bo="reports-amount-strip">
        <Accordion
          type="single"
          headingLevel={2}
          variant="outlined"
          value={openFilter ? [SETTINGS] : []}
          onValueChange={handleStripClick}
          items={[
            {
              value: SETTINGS,
              title: openFilter
                ? "הגדרות דוחות ואישורים"
                : "פתח הגדרות דוחות ואישורים",
              content: (
                <div className="reports-settings">
                  <div
                    className="reports-product"
                    onClickCapture={(event) => {
                      // Native radios only emit change for a new choice. The
                      // previous onClick also logged clicks on the current choice.
                      const input = event.target;
                      if (
                        input.tagName === "INPUT" &&
                        input.name === PRODUCT_GROUP_ID &&
                        input.value === selectedRadioButton
                      ) {
                        inputChange(input.value);
                      }
                    }}
                  >
                    <RadioGroup
                      id={PRODUCT_GROUP_ID}
                      name={PRODUCT_GROUP_ID}
                      label={
                        <Typography
                          component="span"
                          variant="inherit"
                          style={headingStyle}
                          data-mnr-bo="choose-product-title"
                        >
                          בחירת מוצר
                        </Typography>
                      }
                      value={selectedRadioButton || ""}
                      onChange={(event) =>
                        inputChange(event.currentTarget.value)
                      }
                      options={radioOptions}
                      orientation={isDesktop ? "horizontal" : "vertical"}
                    />
                  </div>

                  <Divider decorative />

                  <section
                    className="reports-selection"
                    aria-labelledby={REPORT_HEADING_ID}
                  >
                    <Typography
                      id={REPORT_HEADING_ID}
                      component="h3"
                      variant="inherit"
                      style={headingStyle}
                      data-mnr-bo="product-select-header-title"
                    >
                      בחירת סוג דו״ח למוצר הנבחר
                    </Typography>

                    {isDesktop ? (
                      <Tabs
                        key={selectedRadioButton}
                        label="בחירת סוג דו״ח למוצר הנבחר"
                        variant="underline"
                        orientation="horizontal"
                        activationMode="manual"
                        value={
                          desktopTabIndex < 0
                            ? undefined
                            : String(desktopTabIndex)
                        }
                        onValueChange={onDesktopTabChange}
                        items={reports.map((report, index) => ({
                          value: String(index),
                          label: (
                            <span
                              id={REPORT_TAB_ID(index)}
                              data-mnr-bo={REPORT_TAB_ID(index)}
                            >
                              <span
                                data-mnr-bo={`product-select-header-${index}`}
                              >
                                {report.name}
                              </span>
                            </span>
                          ),
                          content: renderDesktopReportContent(report, index),
                        }))}
                      />
                    ) : (
                      renderMobileReports()
                    )}
                  </section>
                </div>
              ),
            },
          ]}
        />
      </div>

      {get(props, "generalModal.visible", false) && <GeneralMessageModal />}
    </ReportsAndApprovalsStyle>
  );
};

// Page composition only. Individual component states, colors and spacing are
// owned by Menora UI. Existing report-specific content is not restyled here.
const ReportsAndApprovalsStyle = styled.div`
  width: 100%;
  min-width: 0;
  box-sizing: border-box;

  .reports-settings {
    display: grid;
    gap: ${Space6};
    padding: ${Space4} ${Space3};
    min-width: 0;
  }

  .reports-product,
  .reports-selection,
  .reports-mobile-list {
    min-width: 0;
  }

  .reports-selection {
    display: grid;
    gap: ${Space3};
  }

  .reports-mobile-list {
    display: grid;
    gap: ${Space2};
  }

  @media (max-width: 759px) {
    .reports-settings {
      padding-inline: 0;
      gap: ${Space4};
    }
  }
`;

const mapToState = (state) => {
  return {
    reports: get(state, "initialData.configData.reportsData", ""),
    permissions: get(state, "initialData.permissionsData"),
    selectedReport: get(state, "selectedReport", ""),
    isDesktop: get(state, "isDesktop", true),
    generalModal: get(state, "generalModal", {}),
    currentTab: get(state, "currentTab", 0),
    openedFilter: get(state, "openedFilter", true),
    reportDataStripToggle: get(state, "reportDataStripToggle", false),
    reportDataStripToggleView: get(state, "reportDataStripToggleView", false),
    selectedBusinessLine: get(state, "selectedBusinessLine", ""),
  };
};

export default connect(mapToState, null)(ReportsAndApprovals);
