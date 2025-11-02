import { MenuItem, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";
import productData from "../../data/product-data";
import { useEffect, useState } from "react";
import manufacturerList from "../../data/manufacturers";
import SelectField from "../../components/Select";
import InputField from "../../components/TextField/TextField";
import productModel from "../../data/product-model";
import SearchIcon from "../../assets/img/search-normal.svg";

const classes = {
  customCell: {
    padding: "5px",
    border: "1px solid #dae7f3",
    // lineHeight: "1.2",
    textAlign: "center",
    fontSize: "14px",
    fontWeight: 600,
  },
  errorCell: {
    background: "red",
  },
  narrowCell: {
    width: "10px",
  },
  activeCell: {
    borderStyle: "solid",
    borderLeftWidth: "3px",
    borderLeftColor: "#0A87CA",
  },
  inputField: {
    padding: "2px",
    height: "10px",
  },
  menuPaper: {
    maxHeight: 400,
  },
};

const TableSection = ({searchLineNo}) => {

  const rowItems = productData;
  const manufacturers = manufacturerList;
  const productModels = productModel;

  const [tableRows, setTableRows] = useState(rowItems);
  const [activateRow, setActivateRow] = useState(0);

  useEffect(() => {
    if (searchLineNo) {
      const rows = tableRows.filter((item, index) => {
        return item.lineNo == searchLineNo;
      });

      setTableRows(rows);
    } else {
      const rows = productData;
      setTableRows(rows);
    }
  }, [searchLineNo]);



/*   useEffect(() => {
    setTableRows(rowItems);
  }, []);
 */
  const handleSelectRow = (lineNo) => {
    setActivateRow(lineNo);
  };

  const handleChangeName = (e, lineNo) => {
    if (e.target.name == "manufactureName") {
      setTableRows((prev) => {
        return prev.map((item) => {
          if (item.lineNo == lineNo) {
            const mfg = manufacturers.find((m) => m.id == e.target.value);
            return { ...item, manufacturerId: mfg.id, mfgName: mfg.name };
          } else {
            return item;
          }
        });
      });
    } else if (e.target.name == "model") {
      setTableRows((prev) => {
        return prev.map((item) => {
          if (item.lineNo == lineNo) {
            return { ...item, mfgModel: e.target.value };
          } else {
            return item;
          }
        });
      });
    } else if (e.target.name == "quantity") {
      setTableRows((prev) => {
        return prev.map((item) => {
          if (item.lineNo == lineNo) {
            return { ...item, quantity: e.target.value };
          } else {
            return item;
          }
        });
      });
    }
  }

  return (
    <>
      <TableContainer
        className="card CustomScrollbar"
        sx={{ borderRadius: "10px", overflow: "auto", maxHeight: "500px" }}
      >
        <Table>
          <TableHead>
            <TableRow>
              <TableCell
                sx={{ width: "3%" }}
                className={classes.customCell}
              ></TableCell>
              <TableCell
                sx={{ width: "10%" }}
                className={classes.customCell}
                colSpan={2}
              >
                Specified
              </TableCell>
              <TableCell
                sx={{ width: "5%" }}
                className={classes.customCell}
                colSpan={2}
              >
                Dimensions
              </TableCell>
            </TableRow>
            <TableRow sx={{ background: "#f5fbff" }}>
              <TableCell className={classes.customCell}>Line</TableCell>
              <TableCell className={classes.customCell}>Clone</TableCell>
              <TableCell
                sx={{ width: "125px" }}
                className={classes.customCell}
                colSpan={1}
              >
                Name
              </TableCell>
              <TableCell
                sx={{ width: "125px" }}
                className={classes.customCell}
                colSpan={1}
              >
                Model
              </TableCell>
              <TableCell className={classes.customCell} colSpan={1}>
                QTY
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {tableRows &&
              tableRows.map((item, index) => {
                return (
                  <TableRow
                    onClick={() => handleSelectRow(item.lineNo)}
                    key={index}
                    sx={{
                      background: activateRow === item.lineNo ? "#f5fbff " : "",
                    }}
                  >
                    <TableCell className={classes.customCell}>
                      {item.lineNo}
                    </TableCell>
                    <TableCell className={classes.customCell}>
                      {item.clone}
                    </TableCell>
                    <TableCell className={classes.customCell}>
                      <SelectField
                        name="manufactureName"
                        onChange={(e) => handleChangeName(e, item.lineNo)}
                        style={{ width: "150px", height: "50px" }}
                        sx={{
                          border: "none",
                          "& fieldset": { border: "none" },
                        }}
                        value={item.manufacturerId}
                        MenuProps={{ classes: { paper: classes.menuPaper } }}
                      >
                        <MenuItem disabled>Manufacture Name</MenuItem>
                        {manufacturerList &&
                          manufacturerList.map((it, index) => {
                            return (
                              <MenuItem
                                key={it.id}
                                value={it.id}
                                name={it.name}
                              >
                                {it.name}
                              </MenuItem>
                            );
                          })}
                      </SelectField>
                    </TableCell>
                    <TableCell className={classes.customCell}>
                      <SelectField
                        name="model"
                        onChange={(e) => handleChangeName(e, item.lineNo)}
                        style={{ width: "150px", height: "50px" }}
                        sx={{
                          border: "none",
                          "& fieldset": { border: "none" },
                        }}
                        value={item.mfgModel}
                        MenuProps={{ classes: { paper: classes.menuPaper } }}
                      >
                        <MenuItem disabled>Product Model</MenuItem>
                        {productModels &&
                          productModels.map((it, index) => {
                            return (
                              <MenuItem
                                key={it.model}
                                value={it.model}
                                name={it.model}
                              >
                                {it.model}
                              </MenuItem>
                            );
                          })}
                      </SelectField>
                    </TableCell>
                    <TableCell className={classes.customCell}>
                      <InputField
                        sx={{
                          width: "100%",
                          border: "none",
                          "& fieldset": { border: "none" },
                        }}
                        color="primary"
                        variant="outlined"
                        onChange={(e) => handleChangeName(e, item.lineNo)}
                        name="quantity"
                        id="quantity"
                        size="small"
                        margin="none"
                        value={item.quantity}
                        inputProps={{
                          style: {
                            height: "10px ",
                            border: "none",
                          },
                        }}
                      />
                    </TableCell>
                  </TableRow>
                );
              })}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
}

export default TableSection;;