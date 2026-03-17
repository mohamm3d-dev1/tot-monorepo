"use client";

import { Field, FieldAttributes, getIn, useFormikContext } from "formik";
import { useEffect, useState } from "react";
import Dropzone from "react-dropzone";
import Image from "next/image";

import { IFormFileProps } from "./FormFile.types";
import { Link } from "../../../../../../i18n/navigation";
import { useTranslate } from "../../../../../../hooks";
import { Button, Card } from "../../../../../../common";
import { Utils } from "../../../../../../common/molecules/tot-form-provider/form-file/drop-zone-helpers/utils";

const DPFormFile = (props: IFormFileProps) => {
  const { values } = useFormikContext<any>();
  const { readOnly, onChange, ...rest } = props;
  const t = useTranslate("COMP_FormFile");
  const [selectedFiles, setSelectedFiles] = useState<
    Array<
      File & {
        preview: string;
        formattedSize: {
          value: number;
          sizeType: any;
        };
      }
    >
  >([]);

  const handleImageChange = (files: any, form: any, field: any) => {
    if (files && files.length > 0) {
      const previewFiles = files;
      previewFiles.map((file: any) =>
        Object.assign(file, {
          preview: URL.createObjectURL(file),
          formattedSize: Utils.formatBytes(file.size),
        })
      );
      setSelectedFiles(previewFiles);

      const blobs: Array<File> = [];

      const fileReadPromises = Array.from(files).map((file: any) => {
        return new Promise<void>((resolve) => {
          const reader = new FileReader();
          reader.onload = (e) => {
            const blob = new File([new Blob([e.target?.result!])], file.name, {
              type: file.type,
            });
            blobs.push(blob);
            resolve();
          };
          reader.readAsArrayBuffer(file);
        });
      });

      Promise.all(fileReadPromises).then(() => {
        onChange(rest.multiple ? blobs : blobs[0]);
      });
    }
  };

  const handleRemoveFile = (file: any, form: any, field: any) => {
    const files = selectedFiles.filter((f) => f.name !== file.name);

    setSelectedFiles(files);
    onChange(rest.multiple ? files : files[0]);
  };

  useEffect(() => {
    const loadFilesFromValues = async () => {
      const raw = getIn(values, props.name);
      if (!raw) return;

      const files: Array<
        File & {
          preview: string;
          formattedSize: { value: number; sizeType: any };
        }
      > = [];

      const pushFileFromUrl = async (url: string, nameHint?: string) => {
        try {
          const response = await fetch(url);
          const data = await response.blob();
          const name = nameHint || (url && url.split("/").pop()) || props.name;
          const file = new File([data], name, {
            type: data.type || "image/jpeg",
          });
          Object.assign(file, {
            preview: URL.createObjectURL(file),
            formattedSize: Utils.formatBytes(file.size),
          });
          files.push(
            file as File & {
              preview: string;
              formattedSize: { value: number; sizeType: any };
            }
          );
        } catch (e) {}
      };

      if (Array.isArray(raw)) {
        for (const item of raw) {
          if (!item) continue;
          const val = item.value;
          if (!val) continue;
          if (Array.isArray(val)) {
            for (const v of val) {
              if (typeof v === "string")
                await pushFileFromUrl(v, item.propertyId || item.propertyName);
            }
          } else if (typeof val === "string") {
            await pushFileFromUrl(val, item.propertyId || item.propertyName);
          }
        }
      } else if (typeof raw === "string") {
        // single string URL
        await pushFileFromUrl(raw, props.name);
      }

      if (files.length > 0) setSelectedFiles(files);
    };

    loadFilesFromValues();
  }, [values, props.name]);

  return (
    <Field {...rest}>
      {({
        field, // { name, value, onChange, onBlur }
        form, // also touched, errors, values, setXXXX, handleXXXX, dirty, isValid, status, etc.
        meta,
      }: FieldAttributes<any>) => (
        <div className="is-invalid">
          <Dropzone
            {...rest}
            disabled={readOnly}
            onDrop={(acceptedFiles) => {
              handleImageChange(acceptedFiles, form, field);
            }}
          >
            {({ getRootProps, getInputProps }) => (
              <div className="dropzone dz-clickable">
                <div className="dz-message needsclick" {...getRootProps()}>
                  <div className="mb-3">
                    <span className="display-4">
                      <i className="fa-solid fa-cloud-arrow-up  text-muted"></i>{" "}
                    </span>
                  </div>
                  <input type="hidden" {...getInputProps()} />
                  <h4>{t("DROP_FILE_MSG")}</h4>
                </div>
              </div>
            )}
          </Dropzone>
          {selectedFiles && selectedFiles.length > 0 && (
            <div
              className="list-unstyled mb-0 overflow-auto"
              style={{ height: "100px" }}
            >
              {selectedFiles.map((f, i) => {
                return (
                  <Card
                    className="mt-1 mb-0 shadow-none border dz-processing dz-image-preview dz-success dz-complete"
                    key={i + "-file"}
                  >
                    <div className="p-2">
                      <div className="grid grid-cols-12 m-0">
                        <div className="col-span-2 sm:col-auto">
                          {f.type.startsWith("image/") && (
                            <Image
                              src={f.preview}
                              className="avatar-sm"
                              alt={f.name}
                            />
                          )}
                          {!f.type.startsWith("image/") && (
                            <i
                              className={`${Utils.getFileIcon(f.name).icon} fs-1 align-bottom`}
                            ></i>
                          )}
                        </div>
                        <div className="col-span-10 sm:col-auto">
                          <div className="d-flex justify-content-between align-items-center">
                            <Link
                              href="#"
                              className="text-muted font-weight-bold"
                            >
                              {f.name}
                            </Link>
                            <Button
                              aria-label="remove"
                              type="button"
                              className="bg-transparent border-0"
                            >
                              <i
                                className="fa-regular fa-circle-xmark fs-4 text-danger"
                                onClick={() => handleRemoveFile(f, form, field)}
                              />
                            </Button>
                          </div>
                          <p className="mb-0">
                            <strong>{`${f.formattedSize.value} ${f.formattedSize.sizeType}`}</strong>
                          </p>
                        </div>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      )}
    </Field>
  );
};
export default DPFormFile;
