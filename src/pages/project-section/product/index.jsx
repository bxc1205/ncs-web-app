import { createRef, useEffect, useRef, useState } from "react";
import "./style.scss";
import { useSaveChangesContext } from "../../../context/saveChangesPopupContext";
import productData from "../../../data/product-data";
import manufacturerList from "../../../data/manufacturers";
import {
  Box,
  MenuItem,
  Popover,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
} from "@mui/material";
import InputField from "../../../components/TextField/TextField";
import { convertInches, convertToInches } from "../../../common/common";
import linkIcon from "../../../assets/img/Link.svg";
import { useOutletContext, useParams } from "react-router";
import getProduct from "../../../api/getProduct";

const Product = () => {
  const { state, dispatch, isGlobalChangeActive } = useSaveChangesContext();
  // const tableRows = productData;
  const manufacturers = manufacturerList;

  const tableRef = useRef(null);
  // const quantityRefs = Array.from({ length: tableRows.length }, () =>
  //   createRef()
  // );
  // const widthRefs = Array.from({ length: tableRows.length }, () => createRef());

  const [isLoading, setLoading] = useState(false);
  const [expandModel, setExpandModel] = useState(false);
  const [expandPrice, setExpandPrice] = useState(false);
  const [unitOfMeasure, setUnitOfMeasure] = useState("IN XXXX");
  const [selectedTableRow, setSelectedTableRow] = useState(null);
  const [modalAnchorEl, setModalAnchorEl] = useState(null);
  const [instructionAnchorEl, setInstructionAnchorEl] = useState(null);
  const [tableRows, setTableRows] = useState([]);

  const {jobId} = useOutletContext();

  const modalOpen = Boolean(modalAnchorEl);
  const instructionOpen = Boolean(instructionAnchorEl);

  // let {jobId} = useParams();

  const handleScroll = () => {
    // Get the current scroll position
    const scrollY = tableRef.current.scrollTop;
  };

  useEffect(() => {
    getProduct(jobId, setTableRows);
  }, [jobId]);

  const handleSelectRow = (event, row, lineNo, selectedIndex) => {
    // setLineNo(lineNo);
    // setSelectedIndex(selectedIndex);
    // setActivateRow(null);

    // //Handle case (Ctrl+Click) when we click on row with Ctrl pressed (try to select multiple lines)
    // if (event.ctrlKey || event.metaKey) {
    //   // Ctrl+Click: Toggle selection of the clicked row based on lineNo
    //   // If row is already present in selected rows deSelect else add it to seletedrows
    //   if (
    //     selectedRows.some((selectedRow) => selectedRow.lineNo === row.lineNo)
    //   ) {
    //     setSelectedRows(
    //       selectedRows.filter(
    //         (selectedRow) => selectedRow.lineNo !== row.lineNo
    //       )
    //     );
    //   } else {
    //     setSelectedRows([...selectedRows, row]);
    //   }
    // } else {
    //   setSelectedRows([row]);
    // }

    setSelectedTableRow(row);
  };
  const isRowSelected = (row) => {
    //   selectedRows.some((selectedRow) => selectedRow.lineNo === row.lineNo);
    return selectedTableRow == row;
  };
  const handleChange = (e, lineNo) => {};
  const handlePopoverOpen = (event) => {
    setModalAnchorEl(event.currentTarget);
  };
  const handlePopoverClose = () => {
    //  setTimeout(() => setModalAnchorEl(null), 2000);
    setModalAnchorEl(null);
  };
  const handleInstructionPopoverOpen = (event) => {
    setInstructionAnchorEl(event.currentTarget);
  };

  const handleInstructionPopoverClose = () => {
    //  setTimeout(() => setInstructionAnchorEl(null), 2000);
    setInstructionAnchorEl(null);
  };
  const selectedTableRowAttachments =
    selectedTableRow?.attributeList?.attachments?.length > 0
      ? selectedTableRow.attributeList?.attachments
      : [];

  const handleProductSheetLink = (modelName) => {
    const url = `https://www.pottorff.com/product/search/${modelName}`;
    window.open(url, "_blank");
  };

  return (
    <>
      <Box className="box__container__white" sx={{ margin: "40px" }}>
        {/* product table */}
        <div onWheel={handleScroll}>
          <TableContainer
            className="CustomScrollbar card"
            // className={
            //   "CustomScrollbar " +
            //   (isGlobalChangeActive ? "card_model_group" : "card")
            // }
            sx={{
              borderRadius: "10px",
              overflowX: "unset !important",
              overflow: tableRows.length > 7 ? "auto" : "unset",
              maxHeight: "500px !important",
            }}
          >
            <Table>
              <TableHead>
                <TableRow className="tableRows" sx={{ background: "#f5fbff" }}>
                  <TableCell
                    //                    sx={{ width: "30%" }}
                    className={"customCell customHeaderFonts"}
                    colSpan={3}
                  >
                    Specified
                  </TableCell>
                  <TableCell
                    //                    sx={{ width: "70%" }}
                    className={"customCell customHeaderFonts"}
                    colSpan={5}
                  >
                    Dimensions
                  </TableCell>
                  <TableCell
                    //                    sx={{ width: "7%" }}
                    className={"customCell customHeaderFonts"}
                    colSpan={4}
                  >
                    Airflow
                  </TableCell>
                </TableRow>

                <TableRow className="tableRows" sx={{ background: "#f5fbff" }}>
                  <TableCell
                    className={"customCell customHeaderFonts"}
                    colSpan={1}
                  >
                    Line
                  </TableCell>
                  <TableCell
                    className={"customCell customHeaderFonts"}
                    colSpan={1}
                  >
                    Clone
                  </TableCell>
                  <TableCell
                    sx={{ width: "125px" }}
                    className={"customCell customHeaderFonts"}
                    colSpan={1}
                  >
                    Name
                  </TableCell>
                  <TableCell
                    sx={{ width: "120px" }}
                    className={"customCell customHeaderFonts"}
                    colSpan={1}
                  >
                    Model
                  </TableCell>
                  <TableCell
                    className={"customCell customHeaderFonts"}
                    colSpan={1}
                  >
                    QTY
                  </TableCell>
                  <TableCell
                    className={"customCell customHeaderFonts"}
                    colSpan={1}
                  >
                    Width
                  </TableCell>
                  <TableCell
                    className={"customCell customHeaderFonts"}
                    colSpan={1}
                  >
                    Height
                  </TableCell>
                  <TableCell
                    sx={{ width: "20px" }}
                    className={"customCell customHeaderFonts"}
                    colSpan={1}
                  >
                    Diameter
                  </TableCell>
                  <TableCell
                    className={"customCell customHeaderFonts"}
                    colSpan={1}
                  >
                    Unit Of Measure
                  </TableCell>
                  <TableCell
                    className={"customCell customHeaderFonts"}
                    colSpan={1}
                  >
                    Product Tag
                  </TableCell>
                  <TableCell
                    className={"customCell customHeaderFonts"}
                    colSpan={1}
                  >
                    Line Item Notes
                  </TableCell>
                  <TableCell
                    className={"customCell customHeaderFonts"}
                    colSpan={1}
                  >
                    Airflow Direction
                  </TableCell>
                </TableRow>
              </TableHead>
              {isLoading ? (
                <div
                  ref={tableRef}
                  style={{
                    height: "40vh",
                    position: "relative",
                    left: "700px",
                  }}
                >
                  <div className="loader-container">
                    <div className="loader"></div>
                  </div>
                </div>
              ) : (
                <TableBody ref={tableRef}>
                  {tableRows.map((item, index) => {
                    const isWidthTextField =
                      item.attributeList?.lineItems?.Width?.currentValues;
                    const isHeightTextField =
                      item.attributeList?.lineItems?.Height?.currentValues;

                    const isDiameterTextField =
                      item.attributeList?.lineItems?.Diameter?.currentValues;

                    const brandId = item.manufacturerId || brand;

                    return (
                      <TableRow
                        onClick={(e) =>
                          !isGlobalChangeActive
                            ? handleSelectRow(e, item, item.lineNo, index)
                            : null
                        }
                        key={index}
                        sx={{
                          background: isRowSelected(item) ? "#f5fbff" : "",
                          height: "10px !important",
                        }}
                        id={`row-${item.lineNo}`}
                      >
                        <TableCell
                          className={"customCell "}
                          colSpan={1}
                          tabIndex={0}
                          data-index={index}
                          onClick={() => setActiveCell({ row: index, col: 0 })}
                        >
                          {item.lineNo}
                        </TableCell>
                        <TableCell
                          className={"customCell "}
                          colSpan={1}
                          onClick={() => setActiveCell({ row: index, col: 1 })}
                          tabIndex={1}
                          data-index={index}
                        >
                          {item.clone}
                        </TableCell>
                        <TableCell
                          className={"customCell"}
                          colSpan={1}
                          //                          onClick={(e) => handleColumnPress(e, 2, index)}
                        >
                          <Select
                            name="manufacturerId"
                            onChange={(e) => handleChangeName(e, index)}
                            value={brandId}
                            MenuProps={{
                              classes: { paper: "menuPaper" },
                            }}
                            className={`${"focusedSelect"} text_${index}`}
                            inputProps={{ tabIndex: 2, "data-index": 3 }}
                            disabled={isGlobalChangeActive}
                          >
                            <MenuItem className={"menuItem"} disabled>
                              Manufacture Name
                            </MenuItem>
                            {manufacturers.map((item) => (
                              <MenuItem
                                key={item.id}
                                value={item.id}
                                name={item.name}
                                className={"menuItem"}
                              >
                                {item.name}
                              </MenuItem>
                            ))}
                          </Select>
                        </TableCell>
                        <TableCell
                          className={"customCell"}
                          colSpan={1}
                          //                          onClick={(e) => handleColumnPress(e, 3, index)}
                        >
                          {/* <ModelTreeView
                            name="modelId"
                            key={item.lineNo}
                            index={index}
                            quantityRefs={quantityRefs}
                            treeSelectRef={treeSelectRef}
                            selectedRow={selectedRow}
                            setSelectedRow={setSelectedRow}
                            selectedValue={item.modelId || null}
                            data={item.familyList || []}
                            disabled={isGlobalChangeActive}
                            handleSelectModelTree={(e) =>
                              handleSelectModelTree(e, item.id, index)
                            }
                          /> */}
                          {item.mfgModel}
                        </TableCell>
                        <TableCell
                          onClick={(e) => handleColumnPress(e, 4, index)}
                          className={"customCell"}
                          colSpan={1}
                        >
                          <Tooltip
                            title={"Quantity must be greater then 0"}
                            arrow
                          >
                            <InputField
                              tabIndex={4}
                              data-index={index}
                              // inputRef={quantityRefs[index]}
                              value={item?.quantity}
                              className={"customTextField"}
                              name={"quantity"}
                              onChange={(e) => handleChange(e, item.lineNo)}
                              disabled={isGlobalChangeActive}
                              InputProps={{
                                inputProps: {
                                  pattern: "^[+]?d*.?d+$",
                                  tabIndex: 4,
                                  "data-index": index,
                                },
                                style: { fontWeight: 1000 },
                              }}
                            />
                          </Tooltip>
                        </TableCell>

                        <TableCell
                          //                          onClick={(e) => handleColumnPress(e, 5, index)}
                          className={"customCell"}
                          colSpan={1}
                        >
                          <Tooltip
                            title={
                              item.attributeList?.lineItems?.Width?.message
                            }
                            arrow
                          >
                            {isWidthTextField?.length > 0 ? (
                              <Select
                                sx={{
                                  border: "none",
                                  "& fieldset": { border: "none" },
                                }}
                                InputProps={{
                                  inputProps: {
                                    tabIndex: 4,
                                    "data-index": index,
                                  },
                                }}
                                className={"focusedSelect"}
                                name="Width"
                                value={
                                  item.attributeList?.lineItems?.Width
                                    .currentValue
                                }
                                onChange={(e) => handleChange(e, item.lineNo)}
                                disabled={
                                  !item.attributeList?.lineItems?.Width
                                    ?.userEntry || isGlobalChangeActive
                                }
                                // onBlur={() => setBlurApiFlag(true)}
                                onBlur={() => {
                                  onDimensionsBlur(item, index);
                                }}
                                // inputRef={widthRefs[index]}
                              >
                                {isWidthTextField.map((item) => (
                                  <MenuItem value={item}>
                                    {convertInches(item, unitOfMeasure)}
                                  </MenuItem>
                                ))}
                              </Select>
                            ) : (
                              <InputField
                                tabIndex={5}
                                // inputRef={widthRefs[index]}
                                data-index={index}
                                value={convertInches(
                                  item.attributeList.lineItems?.Width
                                    ?.currentValue,
                                  unitOfMeasure
                                )}
                                InputProps={{
                                  inputProps: {
                                    tabIndex: 5,
                                    "data-index": index,
                                  },
                                }}
                                className={"customTextField"}
                                name={"Width"}
                                error={
                                  item.attributeList?.lineItems?.Width?.message
                                }
                                onChange={(e) => handleChange(e, item.lineNo)}
                                disabled={
                                  !item.attributeList.lineItems?.Width
                                    ?.userEntry || isGlobalChangeActive
                                }
                                onBlur={() => {
                                  //setBlurApiFlag(true);
                                  // handleBlur(item, index);
                                  onDimensionsBlur(item, index);
                                }}
                              />
                            )}
                          </Tooltip>
                        </TableCell>

                        <TableCell
                          //                          onClick={(e) => handleColumnPress(e, 6, index)}
                          className={"customCell"}
                          colSpan={1}
                        >
                          <Tooltip
                            title={
                              item.attributeList?.lineItems?.Height?.message
                            }
                            arrow
                          >
                            {isHeightTextField?.length ? (
                              <Select
                                className={"focusedSelect"}
                                onKeyDown={(e) => handleArrowKeys(e, 6, index)}
                                name="Height"
                                value={
                                  item.attributeList?.lineItems?.Height
                                    .currentValue
                                }
                                onChange={(e) => handleChange(e, item.lineNo)}
                                disabled={
                                  !item.attributeList?.lineItems?.Height
                                    ?.userEntry || isGlobalChangeActive
                                }
                                // onBlur={() => setBlurApiFlag(true)}
                                onBlur={() => {
                                  onDimensionsBlur(item, index);
                                }}
                              >
                                {isHeightTextField.map((item) => (
                                  <MenuItem value={item}>
                                    {convertInches(item, unitOfMeasure)}
                                  </MenuItem>
                                ))}
                              </Select>
                            ) : (
                              <InputField
                                tabIndex={6}
                                data-index={index}
                                value={convertInches(
                                  item.attributeList?.lineItems?.Height
                                    ?.currentValue,
                                  unitOfMeasure
                                )}
                                InputProps={{
                                  inputProps: {
                                    tabIndex: 6,
                                    "data-index": index,
                                  },
                                }}
                                className={"customTextField"}
                                name={"Height"}
                                error={
                                  item.attributeList.lineItems?.Height?.message
                                }
                                onChange={(e) => handleChange(e, item.lineNo)}
                                disabled={
                                  !item.attributeList.lineItems?.Height
                                    ?.userEntry || isGlobalChangeActive
                                }
                                onBlur={() => {
                                  //setBlurApiFlag(true);
                                  // handleBlur(item, index);
                                  onDimensionsBlur(item, index);
                                }}
                              />
                            )}
                          </Tooltip>
                        </TableCell>

                        <TableCell
                          onClick={(e) => handleColumnPress(e, 7, index)}
                          className={
                            "customCell" +
                            " " +
                            `${
                              item.attributeList?.lineItems?.Diameter?.message
                                ? "errorField"
                                : ""
                            }
                      ${
                        item.attributeList?.lineItems?.Diameter
                          ? !item.attributeList?.lineItems?.Diameter?.userEntry
                            ? ""
                            : ""
                          : ""
                      }

                    
                      `
                          }
                          colSpan={1}
                        >
                          <Tooltip
                            title={
                              item.attributeList?.lineItems?.Diameter?.message
                            }
                            arrow
                          >
                            {isDiameterTextField?.length ? (
                              <Select
                                className={"focusedSelect"}
                                name="Diameter"
                                value={
                                  item.attributeList?.lineItems?.Diameter
                                    ?.currentValue
                                }
                                onChange={(e) => handleChange(e, item.lineNo)}
                                disabled={
                                  !item.attributeList?.lineItems?.Diameter
                                    ?.userEntry || isGlobalChangeActive
                                }
                                // onBlur={() => setBlurApiFlag(true)}
                                onBlur={() => {
                                  onDimensionsBlur(item, index);
                                }}
                              >
                                {isDiameterTextField.map((item) => (
                                  <MenuItem value={item}>
                                    {" "}
                                    {convertInches(item, unitOfMeasure)}
                                  </MenuItem>
                                ))}
                              </Select>
                            ) : (
                              <InputField
                                tabIndex={7}
                                data-index={index}
                                value={convertInches(
                                  item.attributeList?.lineItems?.Diameter
                                    ?.currentValue,
                                  unitOfMeasure
                                )}
                                InputProps={{
                                  inputProps: {
                                    tabIndex: 7,
                                    "data-index": index,
                                  },
                                }}
                                className={"customTextField"}
                                name={"Diameter"}
                                error={
                                  item.attributeList?.lineItems?.Diameter
                                    ?.message
                                }
                                onChange={(e) => handleChange(e, item.lineNo)}
                                disabled={
                                  !item.attributeList?.lineItems?.Diameter
                                    ?.userEntry || isGlobalChangeActive
                                }
                                onBlur={() => {
                                  //setBlurApiFlag(true);
                                  // handleBlur(item, index);
                                  onDimensionsBlur(item, index);
                                }}
                              />
                            )}
                          </Tooltip>
                        </TableCell>

                        <TableCell
                          onClick={(e) => handleColumnPress(e, 8, index)}
                          className={
                            "customCell" +
                            " " +
                            `${
                              item.attributeList?.lineItems?.Diameter?.message
                                ? "errorField"
                                : ""
                            }
                      ${
                        item.attributeList?.lineItems?.Diameter
                          ? !item.attributeList?.lineItems?.Diameter?.userEntry
                            ? ""
                            : ""
                          : ""
                      }

                     
                      `
                          }
                          colSpan={1}
                        >
                          <Tooltip
                            title={
                              item.attributeList?.lineItems?.Diameter?.message
                            }
                            arrow
                          >
                            {isDiameterTextField?.length ? (
                              <Select
                                className={"focusedSelect"}
                                name="Projection"
                                value={
                                  item.attributeList?.lineItems?.Diameter
                                    ?.currentValue
                                }
                                onChange={(e) => handleChange(e, item.lineNo)}
                                disabled={
                                  !item.attributeList?.lineItems?.Diameter
                                    ?.userEntry || isGlobalChangeActive
                                }
                                // onBlur={() => setBlurApiFlag(true)}
                                onBlur={() => {
                                  onDimensionsBlur(item, index);
                                }}
                              >
                                {isDiameterTextField.map((item) => (
                                  <MenuItem value={item}>
                                    {" "}
                                    {convertInches(item, unitOfMeasure)}
                                  </MenuItem>
                                ))}
                              </Select>
                            ) : (
                              <InputField
                                value={convertInches(
                                  item.attributeList?.lineItems?.Diameter
                                    ?.currentValue,
                                  unitOfMeasure
                                )}
                                className={"customTextField"}
                                name={"Diameter"}
                                error={
                                  item.attributeList?.lineItems?.Diameter
                                    ?.message
                                }
                                onChange={(e) => handleChange(e, item.lineNo)}
                                disabled={
                                  !item.attributeList?.lineItems?.Diameter
                                    ?.userEntry || isGlobalChangeActive
                                }
                                onBlur={() => {
                                  //setBlurApiFlag(true);
                                  // handleBlur(item, index);
                                  onDimensionsBlur(item, index);
                                }}
                              />
                            )}
                          </Tooltip>
                        </TableCell>

                        <TableCell
                          className={"customCell "}
                          colSpan={1}
                          onClick={(e) => handleColumnPress(e, 9, index)}
                        >
                          <InputField
                            className={"customTextField"}
                            name={"productTag"}
                            onChange={(e) => handleChange(e, item.lineNo)}
                            value={item.productTag}
                            disabled={isGlobalChangeActive}
                          />
                        </TableCell>
                        <TableCell
                          className={`${"customCell"}  `}
                          colSpan={1}
                          onClick={(e) => handleColumnPress(e, 10, index)}
                        >
                          <InputField
                            className={"customTextField"}
                            name={"lineItemNotes"}
                            value={item.lineItemNotes}
                            onChange={(e) => handleChange(e, item.lineNo)}
                            disabled={isGlobalChangeActive}
                          />
                        </TableCell>

                        <TableCell className={"customCell"} colSpan={1}>
                          <InputField
                            className={"customTextField"}
                            value={item.airflowDirection}
                            name="airflowDirection"
                            onClick={() => handleToggle(item.lineNo)}
                            disabled={
                              !item.attributeList?.lineItems?.CFM
                                ?.currentValue ||
                              !item.attributeList?.lineItems?.FPM
                                ?.currentValue ||
                              isGlobalChangeActive
                            }
                          />
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              )}
            </Table>
          </TableContainer>
        </div>
        {/* advanced option */}
        <div className="advance-option">
          <div className="frame-parent13">
            <div className="model-group">
              {selectedTableRow && selectedTableRow.description ? (
                <div onMouseEnter={handlePopoverOpen}>
                  <div className="div" style={{ cursor: "pointer" }}>
                    {selectedTableRow?.description}
                  </div>
                  {modalOpen && (
                    <Popover
                      disableRestoreFocus
                      hideBackdrop
                      open={modalOpen}
                      anchorEl={modalAnchorEl}
                      // PaperProps={{ onMouseLeave: handlePopoverClose }}
                      onClose={handlePopoverClose}
                      sx={{
                        marginTop: tableRows.length >= 6 ? "75px" : "18px",
                      }}
                      anchorOrigin={{
                        vertical: "bottom",
                        horizontal: "left",
                      }}
                    >
                      <div
                        onMouseLeave={handlePopoverClose}
                        style={{
                          height: "379px",
                          width: "349px",
                          padding: "20px",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            gap: "10px",
                            flexDirection: "column",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              padding: "0px 0px 12px 0px",
                              borderBottom: "1px solid #C6D8E7",
                            }}
                          >
                            <div
                              className="text-option-grid"
                              style={{ color: "#666666", cursor: "pointer" }}
                              onClick={() =>
                                handleProductSheetLink(
                                  selectedTableRow.description
                                )
                              }
                            >
                              {selectedTableRow?.description}
                            </div>
                            <div
                              style={{
                                display: "flex",
                                gap: "10px",
                                cursor: "pointer",
                              }}
                            >
                              <img
                                style={{ width: "20px" }}
                                src={linkIcon}
                                onClick={() =>
                                  handleProductSheetLink(
                                    selectedTableRow.description
                                  )
                                }
                              />
                            </div>
                          </div>
                          <div style={{ width: "301px", height: "287px" }}>
                            <img
                              alt="ellipse icon"
                              src={`/DataHtml/${selectedTableRow?.attributeList?.modelImageURL}`}
                              style={{ height: "300px", width: "300px" }}
                            />
                          </div>
                        </div>
                      </div>
                    </Popover>
                  )}
                </div>
              ) : (
                <div
                  className="div"
                  style={{
                    color: !selectedTableRow?.description ? "grey" : null,
                    opacity: !selectedTableRow?.description ? "0.4" : null,
                  }}
                >
                  Model
                </div>
              )}
              <div
                onClick={() =>
                  handleProductSheetLink(selectedTableRow?.description)
                }
                className="div"
                style={{
                  color: !selectedTableRow?.description ? "grey" : null,
                  opacity: !selectedTableRow?.description ? "0.4" : null,
                  cursor: !selectedTableRow?.description ? null : "pointer",
                }}
              >
                Product Sheet
              </div>
              {selectedTableRow?.description ? (
                <div
                // onMouseEnter={
                //   selectedTableRowAttachments.length !== 0
                //     ? handleInstructionPopoverOpen
                //     : null
                // }
                >
                  <div
                    className="div"
                    style={{
                      color:
                        selectedTableRowAttachments.length === 0
                          ? "grey"
                          : null,
                      opacity:
                        selectedTableRowAttachments.length === 0 ? "0.4" : null,
                      cursor:
                        selectedTableRowAttachments.length === 0
                          ? "disabled"
                          : "pointer",
                    }}
                    onClick={handleInstructionPopoverOpen}
                  >
                    Installation Instruction
                  </div>
                  {instructionOpen && (
                    <Popover
                      // disableRestoreFocus
                      // hideBackdrop
                      open={instructionOpen}
                      anchorEl={instructionAnchorEl}
                      // PaperProps={{
                      //   onMouseLeave: handleInstructionPopoverClose,
                      // }}
                      onClose={handleInstructionPopoverClose}
                      sx={{
                        marginTop: tableRows.length >= 6 ? "75px" : "18px",
                      }}
                      anchorOrigin={{
                        vertical: "bottom",
                        horizontal: "left",
                      }}
                    >
                      <div
                        style={{
                          height: "300px",
                          width: "349px",
                          padding: "20px",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            gap: "10px",
                            flexDirection: "column",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              padding: "0px 0px 12px 0px",
                              borderBottom: "1px solid #C6D8E7",
                              width: "315px",
                              height: "25px",
                            }}
                          >
                            <div
                              className="text-option-grid"
                              style={{ color: "#666666", cursor: "pointer" }}
                            >
                              Installation Instruction
                            </div>
                          </div>
                          <div style={{ width: "315px", height: "200px" }}>
                            {selectedTableRowAttachments.map((item, index) => {
                              return (
                                <li
                                  style={{
                                    cursor: "pointer",
                                    fontSize: "12px",
                                    paddingTop: "10px",
                                  }}
                                  key={index}
                                >
                                  <a
                                    href={
                                      process.env.REACT_APP_PUBLIC_URL +
                                      `/DataHtml/${item.url}`
                                    }
                                    target="_blank"
                                  >
                                    {item.name}
                                  </a>
                                </li>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </Popover>
                  )}
                </div>
              ) : (
                <div
                  className="div"
                  style={{
                    color: !selectedTableRow?.description ? "grey" : null,
                    opacity: !selectedTableRow?.description ? "0.4" : null,
                  }}
                >
                  Installation Instruction
                </div>
              )}
            </div>
            {/* <div className="vuesax-parent">
              {!selectedTableRow.description ? (
                <p
                  className="hide-show-text"
                  style={{
                    color: !selectedTableRow.description ? "grey" : null,
                    opacity: !selectedTableRow.description ? "0.4" : null,
                  }}
                >
                  {!hideDisableFields ? "Hide" : "Show"}
                </p>
              ) : (
                <p
                  className="hide-show-text"
                  style={{ cursor: "pointer" }}
                  onClick={() => setHideDisableFields(!hideDisableFields)}
                >
                  {!hideDisableFields ? "Hide" : "Show"}
                </p>
              )}
            </div> */}
          </div>
        </div>
      </Box>
    </>
  );
};

export default Product;
